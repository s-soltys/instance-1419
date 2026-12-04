#!/usr/bin/env python3
"""
Local VoxCPM2-8bit batch synthesis + Parakeet TDT v3 Prosody/Acoustic QA worker for Instance-1419.

Architecture (Apple Silicon 16 GB unified memory safe):
  1. Load mlx-community/VoxCPM2-8bit ONCE with bounded MLX cache.
  2. Enforce 1-Biological-Anchor-Per-Speaker:
       - Primary cast anchors live in versioned `assets/voice-anchors/*.wav`.
       - When `requireCommittedAnchors=true`, fail loudly if a locked biological anchor is
         missing (unless `--force-anchors` is explicitly passed) so fresh worktrees/PRs never
         silently regenerate different voice actors.
       - Degraded emotions (`clipped`, `fractured`) use timbre-locked derived prompt clips
         (`assets/voice-anchors/prompts/*.wav`) cloned FROM the speaker's single biological
         anchor (evaluated over 4 candidates with Parakeet WER/punctuation + mel-timbre
         similarity verification), NEVER separate VoiceDesign seeds.
  3. Synthesize pending lines in Mode 4 Combined Reference + Prompt:
       - `ref_audio` ALWAYS points to the speaker's single biological anchor (timbre lock).
       - `prompt_audio` + `prompt_text` points to the derived emotion prompt (if defined)
         or the biological anchor (cadence/prosody lock).
       - Mid-sentence `—` cut-off interrupt lines synthesize a calm natural completion
         (`cutoffFullText`) and hard-cut cleanly right after `cutoffAfterWord` using Parakeet
         word timestamps + 12ms fade-out, eliminating trailing gibberish hallucinations.
  4. Multi-take & Parakeet TDT v3 Composite QA:
       - Evaluates WER, onset drop, trailing extra words, Parakeet punctuated clause-boundary
         alignment (dropped/extra questions, swallowed periods, period migration, false mid-clause
         stops), non-speech tail hallucination (word-end lag + post-silence energy/F0 burst),
         excessive internal pauses, and F0/mel-band timbre consistency vs the biological anchor.
       - Automatically runs up to `sttQaMaxRetries` targeted retry rounds (or `--multi-take=N`
         up-front candidates) with slight seed/CFG diversity, keeping the lowest-penalty take.
  5. Encode winning audio with anti-click fades, character EQ, and short-clip-safe 2-pass
     EBU R128 (-17 LUFS) normalization into 24 kHz mono 64 kbps MP3 (no agate).
"""
from __future__ import annotations

import argparse
import gc
import hashlib
import json
import math
import os
import re
import resource
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any

import mlx.core as mx
import numpy as np
import soundfile as sf
from mlx_audio.stt import load as load_stt
from mlx_audio.tts.utils import load_model


# ---------------------------------------------------------------------------
# Audio DSP, Acoustic Fingerprinting & Short-Clip-Safe Loudness Encoding
# ---------------------------------------------------------------------------

def deterministic_seed(key: str) -> int:
    digest = hashlib.sha1(key.encode("utf-8")).hexdigest()
    return int(digest[:8], 16) % (2 ** 31 - 1)


def sha256_file_short(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()[:16]


def trim_edge_silence(wav: np.ndarray, sr: int, pad_s: float = 0.06, tail_s: float = 0.13) -> np.ndarray:
    """Trim dead leading/trailing silence while keeping soft consonant onsets and breath tail."""
    wav = np.asarray(wav, dtype=np.float32).reshape(-1)
    if len(wav) == 0:
        return wav
    peak = float(np.max(np.abs(wav)))
    if peak < 1e-4:
        return wav
    thresh = max(peak * 0.005, 1e-4)
    idx = np.where(np.abs(wav) > thresh)[0]
    if len(idx) == 0:
        return wav
    start = max(0, int(idx[0]) - int(sr * pad_s))
    end = min(len(wav), int(idx[-1]) + int(sr * tail_s))
    return wav[start:end]


def _resample_linear(wav: np.ndarray, sr_in: int, sr_out: int) -> np.ndarray:
    if sr_in == sr_out or len(wav) == 0:
        return wav.astype(np.float32, copy=False)
    n_out = max(1, int(round(len(wav) * (sr_out / float(sr_in)))))
    x_old = np.linspace(0.0, 1.0, len(wav), endpoint=False)
    x_new = np.linspace(0.0, 1.0, n_out, endpoint=False)
    return np.interp(x_new, x_old, wav).astype(np.float32)


def _compute_f0_frames(wav16: np.ndarray, sr: int = 16000) -> list[float]:
    """Fast numpy normalized autocorrelation F0 tracker on 8kHz-decimated 40ms frames (70..340 Hz)."""
    if len(wav16) < 1280:
        return []
    rms_all = float(np.sqrt(np.mean(wav16 ** 2)))
    if rms_all < 1e-4:
        return []
    win = 640   # 40ms @ 16k
    step = 480  # 30ms @ 16k
    min_energy = (max(rms_all * 0.25, 0.008) ** 2) * win
    f0s: list[float] = []
    lags = np.arange(23, 115)  # 8000 / lag -> 347 Hz .. 69.5 Hz
    for i in range(0, len(wav16) - win, step):
        frame = wav16[i : i + win]
        if float(np.dot(frame, frame)) < min_energy:
            continue
        f8 = frame[::2] - float(np.mean(frame[::2]))
        e0 = float(np.dot(f8, f8))
        if e0 < 1e-6:
            continue
        # Autocorrelation via FFT
        nfft = 1024
        spec = np.fft.rfft(f8, n=nfft)
        ac = np.fft.irfft(spec * np.conj(spec), n=nfft)[: len(f8)]
        # Normalize by windowed energy per lag
        csum = np.concatenate(([0.0], np.cumsum(f8 * f8)))
        n8 = len(f8)
        best_r = 0.0
        best_lag = 0
        corrs = []
        for lag in lags:
            e1 = csum[n8 - lag]
            e2 = csum[n8] - csum[lag]
            denom = math.sqrt(max(e1 * e2, 1e-12))
            r = float(ac[lag]) / denom
            corrs.append((int(lag), r))
            if r > best_r:
                best_r = r
                best_lag = int(lag)
        if best_r >= 0.52:
            chosen = best_lag
            for k in range(1, len(corrs) - 1):
                lag_c, r_c = corrs[k]
                if r_c >= corrs[k - 1][1] and r_c >= corrs[k + 1][1] and r_c >= best_r * 0.90 and r_c >= 0.55:
                    chosen = lag_c
                    break
            f0s.append(8000.0 / float(chosen))
    return f0s


def _compute_log_mel_profile(wav16: np.ndarray, sr: int = 16000, n_bands: int = 16) -> np.ndarray:
    """Zero-dependency 16-band log-mel vocal-tract spectral fingerprint normalized to unit L2."""
    nfft = 512
    hop = 320
    if len(wav16) < nfft:
        return np.zeros(n_bands, dtype=np.float32)
    rms_all = float(np.sqrt(np.mean(wav16 ** 2)))
    if rms_all < 1e-4:
        return np.zeros(n_bands, dtype=np.float32)

    freqs = np.fft.rfftfreq(nfft, d=1.0 / sr)
    mel_min = 2595.0 * math.log10(1.0 + 90.0 / 700.0)
    mel_max = 2595.0 * math.log10(1.0 + 7400.0 / 700.0)
    mel_edges = np.linspace(mel_min, mel_max, n_bands + 2)
    hz_edges = 700.0 * (10.0 ** (mel_edges / 2595.0) - 1.0)
    fb = np.zeros((n_bands, len(freqs)), dtype=np.float32)
    for b in range(n_bands):
        lo, mid, hi = hz_edges[b], hz_edges[b + 1], hz_edges[b + 2]
        left = (freqs - lo) / max(mid - lo, 1e-6)
        right = (hi - freqs) / max(hi - mid, 1e-6)
        fb[b] = np.maximum(0.0, np.minimum(left, right))

    hann = np.hanning(nfft).astype(np.float32)
    min_e = (max(rms_all * 0.25, 0.008) ** 2) * nfft
    acc = np.zeros(n_bands, dtype=np.float64)
    count = 0
    for i in range(0, len(wav16) - nfft, hop):
        frame = wav16[i : i + nfft]
        if float(np.dot(frame, frame)) < min_e:
            continue
        mag2 = np.abs(np.fft.rfft(frame * hann)) ** 2
        band_e = fb @ mag2
        acc += np.log1p(band_e / (float(np.sum(band_e)) + 1e-9) * 100.0)
        count += 1
    if count == 0:
        return np.zeros(n_bands, dtype=np.float32)
    vec = (acc / float(count)).astype(np.float32)
    norm = float(np.linalg.norm(vec))
    return vec / norm if norm > 1e-9 else vec


def compute_acoustic_fingerprint(wav: np.ndarray, sr: int) -> dict[str, Any]:
    wav = np.asarray(wav, dtype=np.float32).reshape(-1)
    wav16 = _resample_linear(wav, sr, 16000)
    f0s = _compute_f0_frames(wav16, 16000)
    mel_vec = _compute_log_mel_profile(wav16, 16000)
    # Spectral centroid (Hz) across voiced speech energy — catches shouting/shrill outliers
    nfft_c = 1024
    hop_c = 512
    centroid_vals: list[float] = []
    if len(wav16) >= nfft_c:
        win_c = np.hanning(nfft_c).astype(np.float32)
        freqs_c = np.fft.rfftfreq(nfft_c, 1.0 / 16000.0)
        for st in range(0, len(wav16) - nfft_c + 1, hop_c):
            seg_c = wav16[st : st + nfft_c]
            if float(np.sqrt(np.mean(seg_c * seg_c))) < 0.015:
                continue
            mag_c = np.abs(np.fft.rfft(seg_c * win_c))
            msum = float(np.sum(mag_c))
            if msum > 1e-6:
                centroid_vals.append(float(np.sum(freqs_c * mag_c) / msum))
    centroid_hz = round(float(np.median(centroid_vals)), 1) if centroid_vals else 0.0
    f0_med = float(np.median(f0s)) if f0s else 0.0
    half_shift_pct = 0.0
    if len(f0s) >= 8:
        mid = len(f0s) // 2
        first_m = float(np.median(f0s[:mid]))
        second_m = float(np.median(f0s[mid:]))
        if f0_med > 1.0:
            half_shift_pct = round(((second_m - first_m) / f0_med) * 100.0, 1)

    # Frame RMS envelope (20ms win, 10ms hop) for pause & tail-burst detection
    hop = 160
    win = 320
    n_frames = max(0, (len(wav16) - win) // hop)
    rms_frames = np.zeros(n_frames, dtype=np.float32)
    for k in range(n_frames):
        seg = wav16[k * hop : k * hop + win]
        rms_frames[k] = float(np.sqrt(np.mean(seg * seg)))

    max_rms = float(np.max(rms_frames)) if n_frames > 0 else 0.0
    sil_thresh = max(max_rms * 0.055, 0.008)
    speech = rms_frames > sil_thresh
    speech_idx = np.where(speech)[0]

    max_pause_ms = 0
    tail_burst_after_gap = False
    tail_burst_db = -99.0
    if len(speech_idx) > 0:
        first_sp = int(speech_idx[0])
        last_sp = int(speech_idx[-1])
        cur_sil = 0
        pauses: list[tuple[int, int]] = []  # (start_frame, dur_ms)
        for k in range(first_sp, last_sp + 1):
            if speech[k]:
                if cur_sil >= 20:
                    pauses.append((k - cur_sil, cur_sil * 10))
                cur_sil = 0
            else:
                cur_sil += 1
        max_pause_ms = max((p[1] for p in pauses), default=0)

        # Detect non-speech tail hallucination like ovs_open_high:
        # significant pause (>= 550ms) near the end followed by an isolated low-ZCR drone or trailing burst
        for p_start, p_dur in reversed(pauses):
            after_start = p_start + (p_dur // 10)
            after_len_ms = (last_sp - after_start + 1) * 10
            if p_dur >= 550 and after_len_ms >= 300:
                seg_tail = wav16[after_start * hop : (last_sp + 1) * hop]
                seg_body = wav16[first_sp * hop : p_start * hop]
                if len(seg_tail) >= 3200 and len(seg_body) >= 3200:
                    tail_rms = float(np.sqrt(np.mean(seg_tail * seg_tail)))
                    tail_burst_db = round(20.0 * math.log10(max(tail_rms, 1e-9)), 1)
                    # Check spectral similarity between tail segment and speech body (non-speech groan diverges sharply)
                    mel_body = _compute_log_mel_profile(seg_body, 16000)
                    mel_tail = _compute_log_mel_profile(seg_tail, 16000)
                    sim_bt = float(np.dot(mel_body, mel_tail))
                    if sim_bt < 0.78 and p_dur >= 650:
                        tail_burst_after_gap = True
                break

    return {
        "f0_med": round(f0_med, 1),
        "f0_frames": len(f0s),
        "half_f0_shift_pct": half_shift_pct,
        "mel_vec": mel_vec,
        "centroid_hz": centroid_hz,
        "max_pause_ms": int(max_pause_ms),
        "tail_burst_after_gap": bool(tail_burst_after_gap),
        "tail_burst_db": tail_burst_db,
        "rms_frames": rms_frames,
    }


def analyze_audio(wav: np.ndarray, sr: int, text: str) -> dict[str, float]:
    wav = np.asarray(wav, dtype=np.float32).reshape(-1)
    dur = len(wav) / float(sr) if sr > 0 else 0.0
    peak = float(np.max(np.abs(wav))) if len(wav) else 0.0
    rms = float(np.sqrt(np.mean(wav ** 2))) if len(wav) else 0.0
    cps = len(text) / dur if dur > 0 else 0.0
    return {
        "duration_s": round(dur, 2),
        "peak": round(peak, 4),
        "rms_db": round(20.0 * math.log10(max(rms, 1e-9)), 1),
        "chars_per_sec": round(cps, 1),
    }


def is_audio_healthy(stats: dict[str, float], text: str) -> tuple[bool, str]:
    dur = stats["duration_s"]
    peak = stats["peak"]
    cps = stats["chars_per_sec"]
    if dur < 0.35:
        return False, f"too short ({dur}s)"
    if peak < 0.02:
        return False, f"near-silent (peak={peak})"
    if len(text) >= 24:
        if cps < 7.5:
            return False, f"possible stretch/hallucination (cps={cps}, dur={dur}s)"
        if cps > 23.5:
            return False, f"possible premature cutoff/rush (cps={cps}, dur={dur}s)"
    if dur > 26.0:
        return False, f"runaway duration ({dur}s)"
    return True, "ok"


def measure_mp3_lufs(mp3_path: str) -> float | None:
    res = subprocess.run(
        [
            "ffmpeg", "-i", mp3_path,
            "-af", "loudnorm=I=-17:TP=-1.5:LRA=11:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", res.stderr, re.DOTALL)
    if not m:
        return None
    try:
        return round(float(json.loads(m.group(0))["input_i"]), 2)
    except Exception:
        return None


def encode_mp3_clean(
    wav: np.ndarray,
    sr: int,
    out_path: str,
    ffmpeg_filter: str,
    bitrate: str = "64k",
    target_sr: int | None = None,
    target_lufs: float = -17.0,
) -> float | None:
    """
    Encode speech WAV to mono MP3 (default 24 kHz / 64 kbps) with anti-click edge fades,
    character EQ, and short-clip-safe 2-pass linear EBU R128 loudness normalization (-17 LUFS).
    For clips shorter than 3.5s, Pass-1 loudness measurement tiles the signal to >= 4.0s
    so EBU R128 gating never under-normalizes brief utterances like 'Channel closed.'.
    """
    wav = trim_edge_silence(wav, sr)
    out_sr = int(target_sr or sr)
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = tf.name
    tmp_measure_wav = None
    try:
        sf.write(tmp_wav, wav, sr)
        dur_s = len(wav) / float(sr) if sr > 0 else 0.0
        if dur_s < 3.5 and len(wav) > 0:
            reps = max(2, int(math.ceil(4.2 / max(dur_s, 0.2))))
            gap = np.zeros(int(sr * 0.12), dtype=np.float32)
            tiled = np.concatenate([np.concatenate([wav, gap]) for _ in range(reps)])
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tfm:
                tmp_measure_wav = tfm.name
            sf.write(tmp_measure_wav, tiled, sr)
            measure_input = tmp_measure_wav
        else:
            measure_input = tmp_wav

        raw_filter = ffmpeg_filter.strip() if ffmpeg_filter else "highpass=f=80,lowpass=f=14000"
        parts = [
            p.strip()
            for p in raw_filter.split(",")
            if p.strip() and not p.strip().startswith("loudnorm")
        ]
        chain_parts = [*parts, "afade=t=in:st=0:d=0.015", "areverse", "afade=t=in:st=0:d=0.025", "areverse"]
        pre_chain = ",".join(chain_parts)

        measure = subprocess.run(
            [
                "ffmpeg", "-y", "-i", measure_input,
                "-af", f"{pre_chain},loudnorm=I={target_lufs}:TP=-1.5:LRA=11:print_format=json",
                "-f", "null", "-",
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", measure.stderr, re.DOTALL)
        if m:
            stats = json.loads(m.group(0))
            in_i = float(stats["input_i"]) if stats.get("input_i") not in (None, "-inf", "inf") else target_lufs
            # For very short clips where linear loudnorm still clamps, use direct linear volume gain + true-peak limiter
            if dur_s < 3.0 and math.isfinite(in_i):
                gain_db = max(-12.0, min(14.0, target_lufs - in_i - 1.1))
                full_filter = f"{pre_chain},volume={gain_db:.2f}dB,alimiter=limit=0.84:attack=3:release=40"
            else:
                ln_filter = (
                    f"loudnorm=I={target_lufs}:TP=-1.5:LRA=11:linear=true:"
                    f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
                    f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
                    f"offset={stats['target_offset']}"
                )
                full_filter = f"{pre_chain},{ln_filter}"
        else:
            full_filter = f"{pre_chain},loudnorm=I={target_lufs}:TP=-1.5:LRA=11"

        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", tmp_wav,
                "-af", full_filter,
                "-ac", "1", "-ar", str(out_sr),
                "-codec:a", "libmp3lame", "-b:a", bitrate,
                out_path,
            ],
            check=True,
        )
        return measure_mp3_lufs(out_path)
    finally:
        if os.path.exists(tmp_wav):
            os.unlink(tmp_wav)
        if tmp_measure_wav and os.path.exists(tmp_measure_wav):
            os.unlink(tmp_measure_wav)


# ---------------------------------------------------------------------------
# WER, Punctuation/Clause Alignment & Parakeet Word-Timestamp Helpers
# ---------------------------------------------------------------------------

CONTRACTIONS = {
    "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "won't": "will not", "can't": "cannot", "isn't": "is not",
    "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "haven't": "have not", "hasn't": "has not", "hadn't": "had not",
    "wouldn't": "would not", "couldn't": "could not", "shouldn't": "should not",
    "you're": "you are", "we're": "we are", "they're": "they are",
    "i'm": "i am", "it's": "it is", "that's": "that is",
    "there's": "there is", "here's": "here is", "what's": "what is",
    "who's": "who is", "nobody's": "nobody is", "someone's": "someone is",
    "everything's": "everything is", "i've": "i have", "you've": "you have",
    "we've": "we have", "they've": "they have", "i'll": "i will",
    "you'll": "you will", "we'll": "we will", "they'll": "they will",
    "i'd": "i would", "you'd": "you would", "we'd": "we would",
    "they'd": "they would", "let's": "let us",
    "all right": "alright", "hold onto": "hold on to", "a cross": "across",
}

ONES = {
    0: "zero", 1: "one", 2: "two", 3: "three", 4: "four",
    5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine",
    10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen",
    15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen",
}
TENS = {
    20: "twenty", 30: "thirty", 40: "forty", 50: "fifty",
    60: "sixty", 70: "seventy", 80: "eighty", 90: "ninety",
}

SPECIAL_DIGITS = [
    (r"\b41802\b", "forty one thousand eight hundred and two"),
    (r"\b41000\b", "forty one thousand"),
    (r"\b1417\b", "one thousand four hundred and seventeen"),
    (r"\b1400\b", "fourteen hundred"),
    (r"\bj1419a\b", "j fourteen nineteen a"),
    (r"\bj1419\b", "j fourteen nineteen"),
    (r"\b1419a\b", "fourteen nineteen a"),
    (r"\b1419\b", "fourteen nineteen"),
    (r"\b1420\b", "fourteen twenty"),
    (r"\b1418\b", "fourteen eighteen"),
    (r"\b1411\b", "fourteen eleven"),
    (r"\b1406\b", "fourteen oh six"),
    (r"\b0812\b", "oh eight twelve"),
    (r"\b04\b", "zero four"),
    (r"\b6:30\b", "six thirty"),
]

SHORT_INTERJECTION_OPENERS = {
    "no", "yes", "right", "sure", "good", "okay", "alright", "hey", "hi", "well",
    "wait", "easy", "close", "smart", "noted", "confirmed", "copy", "same", "deal",
    "logged", "understood", "careful", "honestly", "shh", "sorry",
}


def int_to_words(n: int) -> str:
    if n < 20:
        return ONES[n]
    if n < 100:
        t, r = divmod(n, 10)
        return TENS[t * 10] if r == 0 else f"{TENS[t * 10]} {ONES[r]}"
    if n == 100:
        return "one hundred"
    return str(n)


def normalize_for_wer(text: str) -> list[str]:
    s = text.lower()
    s = re.sub(r"(?<=\d),(?=\d)", "", s)
    s = re.sub(r"(\d+)%", r"\1 percent", s)
    s = s.replace("’", "'").replace("—", " ").replace("–", " ").replace("-", " ")
    for k, v in CONTRACTIONS.items():
        s = re.sub(rf"\b{re.escape(k)}\b", v, s)
    for pat, rep in SPECIAL_DIGITS:
        s = re.sub(pat, rep, s)
    s = re.sub(r"\b(\d{1,3})\b", lambda m: int_to_words(int(m.group(1))) if int(m.group(1)) <= 100 else m.group(1), s)
    s = re.sub(r"[^a-z0-9\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s.split(" ") if s else []


def compute_wer(ref_text: str, hyp_text: str) -> float:
    ref = normalize_for_wer(ref_text)
    hyp = normalize_for_wer(hyp_text)
    if not ref:
        return 0.0 if not hyp else 1.0
    n, m = len(ref), len(hyp)
    dp = list(range(m + 1))
    for i in range(1, n + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, m + 1):
            cur = dp[j]
            if ref[i - 1] == hyp[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = cur
    return round(dp[m] / float(n), 3)


def wer_threshold(ref_text: str, default_max: float) -> float:
    wc = len(normalize_for_wer(ref_text))
    if wc < 5:
        return max(default_max, 0.20)
    return default_max


def has_onset_drop(ref_text: str, hyp_text: str) -> bool:
    ref = normalize_for_wer(ref_text)
    hyp = normalize_for_wer(hyp_text)
    if len(ref) < 2 or not hyp:
        return len(ref) >= 1 and not hyp
    return len(hyp) < len(ref) and hyp[0] != ref[0] and hyp[0] == ref[1]


def has_trailing_extra_words(ref_text: str, hyp_text: str) -> bool:
    ref = normalize_for_wer(ref_text)
    hyp = normalize_for_wer(hyp_text)
    if not ref or len(hyp) <= len(ref):
        return False
    tail = ref[-min(2, len(ref)):]
    for i in range(max(0, len(ref) - 3), len(hyp) - len(tail)):
        if hyp[i : i + len(tail)] == tail:
            return True
    return False


def _tokenize_with_punct(text: str) -> list[tuple[str, str]]:
    if not text:
        return []
    s = re.sub(r"(?<=\d),(?=\d)", "", text)
    s = re.sub(r"(\d+)%", r"\1 percent", s)
    s = s.replace("’", "'").replace("...", ", ").replace("—", ", ").replace("–", ", ")
    for pat, rep in SPECIAL_DIGITS:
        s = re.sub(pat, rep, s, flags=re.IGNORECASE)
    s = re.sub(r"\b(\d{1,3})\b", lambda m: int_to_words(int(m.group(1))) if int(m.group(1)) <= 100 else m.group(1), s)
    tokens: list[tuple[str, str]] = []
    for raw in s.strip().split():
        m = re.search(r"([.?!;:,]+)[\"'”’)]*$", raw)
        pr = m.group(1) if m else ""
        if "?" in pr:
            punct = "question"
        elif "." in pr or "!" in pr:
            punct = "stop"
        elif ";" in pr or ":" in pr:
            punct = "semi"
        elif "," in pr:
            punct = "comma"
        else:
            punct = "none"
        cleaned = re.sub(r"^[\"'“‘(]+|[\"'”’).,!?;:]+$", "", raw).replace("-", " ").lower()
        words = [re.sub(r"[^a-z0-9']", "", w) for w in cleaned.split()]
        words = [w for w in words if w]
        for i, w in enumerate(words):
            expanded = CONTRACTIONS.get(w, w).split(" ")
            for j, ew in enumerate(expanded):
                is_last = (i == len(words) - 1) and (j == len(expanded) - 1)
                tokens.append((ew, punct if is_last else "none"))
    return tokens


def _align_tokens(ref_toks: list[tuple[str, str]], hyp_toks: list[tuple[str, str]]) -> list[tuple[int, int]]:
    n, m = len(ref_toks), len(hyp_toks)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = i
    for j in range(m + 1):
        dp[0][j] = j
    for i in range(1, n + 1):
        rw = ref_toks[i - 1][0]
        for j in range(1, m + 1):
            cost = 0 if rw == hyp_toks[j - 1][0] else 1
            dp[i][j] = min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    pairs: list[tuple[int, int]] = []
    i, j = n, m
    while i > 0 or j > 0:
        if i > 0 and j > 0 and dp[i][j] == dp[i - 1][j - 1] + (0 if ref_toks[i - 1][0] == hyp_toks[j - 1][0] else 1):
            pairs.append((i - 1, j - 1))
            i -= 1
            j -= 1
        elif i > 0 and dp[i][j] == dp[i - 1][j] + 1:
            pairs.append((i - 1, -1))
            i -= 1
        else:
            pairs.append((-1, j - 1))
            j -= 1
    pairs.reverse()
    return pairs


def analyze_punctuation_alignment(ref_text: str, hyp_text: str, *, is_cutoff: bool = False) -> tuple[list[str], float]:
    """Mirror of scripts/voice-qa-rules.mjs: detects clause/question/boundary drift from Parakeet punctuation."""
    flags: list[str] = []
    penalty = 0.0
    if not hyp_text.strip():
        return ["EMPTY_TRANSCRIPT"], 5.0

    if has_onset_drop(ref_text, hyp_text):
        flags.append("ONSET_DROP")
        penalty += 3.0
    if has_trailing_extra_words(ref_text, hyp_text):
        flags.append("TRAILING_HALLUCINATION")
        penalty += 3.5

    ref_toks = _tokenize_with_punct(ref_text)
    hyp_toks = _tokenize_with_punct(hyp_text)
    if not ref_toks or not hyp_toks:
        return flags, penalty

    ref_q = sum(1 for _, p in ref_toks if p == "question")
    hyp_q = sum(1 for _, p in hyp_toks if p == "question")
    if not is_cutoff and ref_q > hyp_q:
        flags.append("DROPPED_QUESTION")
        penalty += 2.0
    elif not is_cutoff and hyp_q > ref_q:
        flags.append("EXTRA_QUESTION")
        penalty += 1.5

    pairs = _align_tokens(ref_toks, hyp_toks)
    ref_to_hyp = {ri: hi for ri, hi in pairs if ri >= 0 and hi >= 0}
    if not is_cutoff and ref_q > 0 and hyp_q == ref_q:
        for ri in range(len(ref_toks)):
            if ref_toks[ri][1] == "question":
                hi = ref_to_hyp.get(ri)
                if hi is None or hyp_toks[hi][1] != "question":
                    flags.append("MIGRATED_QUESTION")
                    penalty += 2.2
                    break
    is_major = lambda p: p in ("stop", "question")
    is_break = lambda p: p in ("stop", "question", "semi")

    ref_stops = [ri for ri in range(len(ref_toks) - 1) if is_major(ref_toks[ri][1])]
    hyp_stops_on_ref = [
        ri for ri in range(len(ref_toks) - 1)
        if ri in ref_to_hyp and ref_to_hyp[ri] < len(hyp_toks) - 1 and is_major(hyp_toks[ref_to_hyp[ri]][1])
    ]
    ref_stop_set = set(ref_stops)
    hyp_stop_set = set(hyp_stops_on_ref)
    matched_hyp: set[int] = set()

    last_pos = -1
    for ri in ref_stops:
        clause_len = ri - last_pos
        last_pos = ri
        if ri in hyp_stop_set:
            matched_hyp.add(ri)
            continue
        migrated = None
        for delta in range(1, 5):
            for cand in (ri - delta, ri + delta):
                if 0 <= cand < len(ref_toks) - 1 and cand in hyp_stop_set and cand not in ref_stop_set:
                    migrated = cand
                    break
            if migrated is not None:
                break
        rw, rp = ref_toks[ri]
        if migrated is not None:
            matched_hyp.add(migrated)
            if not (clause_len <= 2 and rw in SHORT_INTERJECTION_OPENERS):
                flags.append(f"BOUNDARY_MIGRATION:{rw}->{ref_toks[migrated][0]}")
                penalty += 2.2
            continue
        hi = ref_to_hyp.get(ri)
        hp = hyp_toks[hi][1] if hi is not None else "none"
        is_benign_opener = clause_len <= 2 and (rw in SHORT_INTERJECTION_OPENERS or hp == "comma") and rp != "question"
        if not is_benign_opener:
            flags.append(f"SENTENCE_COLLAPSE:{rw}")
            penalty += 2.0 if (hp == "none" or clause_len >= 4) else 0.9

    extra_comma_stops = 0
    for ri in hyp_stops_on_ref:
        if ri in ref_stop_set or ri in matched_hyp:
            continue
        rp = ref_toks[ri][1]
        if is_break(rp):
            continue
        if rp == "none":
            prev_p = ref_toks[ri - 1][1] if ri > 0 else "none"
            next_p = ref_toks[ri + 1][1] if ri + 1 < len(ref_toks) else "none"
            flags.append(f"FALSE_MID_CLAUSE_STOP:{ref_toks[ri][0]}")
            penalty += 2.0 if (prev_p == "none" and next_p == "none") else 0.8
        elif rp == "comma":
            extra_comma_stops += 1

    if extra_comma_stops >= 2:
        flags.append("OVER_SEGMENTED_COMMAS")
        penalty += 0.9

    return flags, round(penalty, 2)


def transcribe_with_timestamps(stt_model: Any, wav_path: Path) -> tuple[str, list[dict[str, Any]], float | None]:
    """
    Transcribe WAV via Parakeet TDT v3 and extract word/token timestamps when available.
    Returns (text, word_spans=[{word, start, end}], last_speech_end_s).
    """
    res = stt_model.generate(str(wav_path))
    text = (getattr(res, "text", None) or "").strip()
    word_spans: list[dict[str, Any]] = []
    last_end: float | None = None

    # mlx-audio Parakeet returns .sentences -> .tokens (each with .text, .start, .end / .duration)
    sentences = getattr(res, "sentences", None)
    if sentences:
        cur_word = ""
        cur_start: float | None = None
        cur_end: float | None = None
        for sent in sentences:
            s_end = getattr(sent, "end", None)
            if isinstance(s_end, (int, float)):
                last_end = max(last_end or 0.0, float(s_end))
            tokens = getattr(sent, "tokens", None) or []
            for tok in tokens:
                t_txt = str(getattr(tok, "text", ""))
                t_start = getattr(tok, "start", None)
                t_end = getattr(tok, "end", None)
                if t_end is None and isinstance(t_start, (int, float)):
                    dur = getattr(tok, "duration", 0.0) or 0.0
                    t_end = float(t_start) + float(dur)
                if isinstance(t_end, (int, float)):
                    last_end = max(last_end or 0.0, float(t_end))
                if not t_txt:
                    continue
                if t_txt.startswith(" ") or t_txt.startswith("▁"):
                    if cur_word.strip():
                        word_spans.append({"word": cur_word.strip(), "start": cur_start, "end": cur_end})
                    cur_word = t_txt.lstrip(" ▁")
                    cur_start = float(t_start) if isinstance(t_start, (int, float)) else None
                    cur_end = float(t_end) if isinstance(t_end, (int, float)) else cur_start
                else:
                    cur_word += t_txt
                    if cur_start is None and isinstance(t_start, (int, float)):
                        cur_start = float(t_start)
                    if isinstance(t_end, (int, float)):
                        cur_end = float(t_end)
        if cur_word.strip():
            word_spans.append({"word": cur_word.strip(), "start": cur_start, "end": cur_end})
    else:
        segments = getattr(res, "segments", None) or []
        for seg in segments:
            s_end = seg.get("end") if isinstance(seg, dict) else getattr(seg, "end", None)
            if isinstance(s_end, (int, float)):
                last_end = max(last_end or 0.0, float(s_end))

    return text, word_spans, last_end


def slice_cutoff_audio(
    wav: np.ndarray,
    sr: int,
    spoken_target: str,
    cut_after_word: str,
    word_spans: list[dict[str, Any]],
) -> tuple[np.ndarray, bool]:
    """
    Slice a calm full-sentence synthesis cleanly right after `cut_after_word`
    with a crisp 12ms fade-out so interrupt lines never panic or hallucinate gibberish.
    """
    target_words = normalize_for_wer(spoken_target)
    cut_norm = re.sub(r"[^a-z0-9']", "", cut_after_word.lower())
    dur_s = len(wav) / float(sr) if sr > 0 else 0.0

    # Find matching span around target word count
    cut_time_s: float | None = None
    if word_spans and cut_norm:
        target_idx = max(0, len(target_words) - 1)
        best_dist = 999
        for idx, sp in enumerate(word_spans):
            w_clean = re.sub(r"[^a-z0-9']", "", sp["word"].lower())
            if w_clean == cut_norm and isinstance(sp.get("end"), (int, float)):
                dist = abs(idx - target_idx)
                if dist <= 3 and dist < best_dist:
                    best_dist = dist
                    cut_time_s = float(sp["end"])

    if cut_time_s is None or cut_time_s <= 0.25 or cut_time_s >= dur_s:
        return wav, False

    end_sample = min(len(wav), int(round((cut_time_s + 0.03) * sr)))
    sliced = wav[:end_sample].copy()
    fade_n = min(len(sliced), int(round(0.012 * sr)))
    if fade_n > 1:
        sliced[-fade_n:] *= np.linspace(1.0, 0.0, fade_n, dtype=np.float32)
    return sliced, True


def score_candidate(
    *,
    wav: np.ndarray,
    sr: int,
    spoken_text: str,
    hyp_text: str,
    last_word_end_s: float | None,
    anchor_fp: dict[str, Any],
    cfg: dict[str, Any],
    is_cutoff: bool = False,
) -> dict[str, Any]:
    """Unified composite QA scorer across WER, punctuation/prosody, tail cleanliness, pause, and anchor similarity."""
    stats = analyze_audio(wav, sr, spoken_text)
    fp = compute_acoustic_fingerprint(wav, sr)
    ok_ac, ac_reason = is_audio_healthy(stats, spoken_text)

    wer = compute_wer(spoken_text, hyp_text)
    max_wer = wer_threshold(spoken_text, float(cfg.get("sttQaMaxWer", 0.12)))
    flags, punct_penalty = analyze_punctuation_alignment(spoken_text, hyp_text, is_cutoff=is_cutoff)
    penalty = punct_penalty

    if not ok_ac:
        flags.append(f"ACOUSTIC_UNHEALTHY:{ac_reason}")
        penalty += 3.0

    if wer > max_wer:
        flags.append(f"HIGH_WER:{wer:.3f}")
        penalty += 4.0 * (wer / max(max_wer, 0.05))
    elif wer > 0.0:
        penalty += 1.2 * wer

    # Non-speech tail hallucination check via Parakeet last-word timestamp + RMS energy
    max_tail_lag = float(cfg.get("maxTailLagSec", 0.45))
    dur_s = stats["duration_s"]
    tail_clean = True
    if last_word_end_s is not None and (dur_s - last_word_end_s) > max_tail_lag:
        tail_start_idx = int(round((last_word_end_s + 0.25) * sr))
        tail_seg = wav[tail_start_idx:] if tail_start_idx < len(wav) else np.zeros(0, dtype=np.float32)
        if len(tail_seg) > int(sr * 0.15):
            tail_rms = float(np.sqrt(np.mean(tail_seg * tail_seg)))
            tail_db = 20.0 * math.log10(max(tail_rms, 1e-9))
            if tail_db > float(cfg.get("maxTailEnergyAfterSpeechDb", -34.0)):
                tail_clean = False
                flags.append(f"TAIL_HALLUCINATION_ENERGY:{dur_s - last_word_end_s:.2f}s/{tail_db:.1f}dB")
                penalty += 4.5

    if fp["tail_burst_after_gap"]:
        tail_clean = False
        flags.append(f"TAIL_NONSPEECH_BURST:{fp['tail_burst_db']:.1f}dB")
        penalty += 4.5

    # Internal pause cap
    max_pause_ms_limit = int(round(float(cfg.get("maxInternalPauseSec", 1.35)) * 1000))
    if fp["max_pause_ms"] > max_pause_ms_limit:
        flags.append(f"LONG_PAUSE:{fp['max_pause_ms']}ms")
        penalty += 1.6

    # Timbre & pitch consistency against single biological anchor
    timbre_sim = 1.0
    if np.linalg.norm(anchor_fp["mel_vec"]) > 0 and np.linalg.norm(fp["mel_vec"]) > 0:
        timbre_sim = round(float(np.dot(anchor_fp["mel_vec"], fp["mel_vec"])), 3)
        min_sim = float(cfg.get("minTimbreSimilarity", 0.88))
        if timbre_sim < min_sim:
            flags.append(f"TIMBRE_DRIFT:{timbre_sim:.3f}")
            penalty += 3.5 * (min_sim - timbre_sim) * 10.0

    f0_shift_st = 0.0
    if anchor_fp["f0_med"] > 40.0 and fp["f0_med"] > 40.0:
        f0_shift_st = round(abs(12.0 * math.log2(fp["f0_med"] / anchor_fp["f0_med"])), 2)
        max_st = float(cfg.get("maxPitchShiftSemitones", 2.6))
        if f0_shift_st > max_st:
            flags.append(f"PITCH_SHIFT:{f0_shift_st:.1f}st")
            penalty += 1.5 + 0.5 * (f0_shift_st - max_st)
        else:
            # Gentle continuous preference toward the biological anchor's exact vocal pitch pocket
            penalty += round(f0_shift_st * 0.08, 3)

    if abs(fp["half_f0_shift_pct"]) >= 32.0:
        flags.append(f"MID_CLIP_PITCH_JUMP:{fp['half_f0_shift_pct']:+.0f}%")
        penalty += 1.2

    # Catch shouting / shrill upper-register outbursts (e.g., tender lines yelled at +40% spectral centroid)
    anchor_c = float(anchor_fp.get("centroid_hz") or 0.0)
    cand_c = float(fp.get("centroid_hz") or 0.0)
    if anchor_c > 250.0 and cand_c > anchor_c * 1.42:
        flags.append(f"SHOUT_OR_TIMBRE_SPIKE:{int(cand_c)}Hz")
        penalty += 2.2

    # Speaking rate drift
    if len(spoken_text) >= 32:
        if stats["chars_per_sec"] < 9.5 or stats["chars_per_sec"] > 20.5:
            flags.append(f"PACING_DRIFT:{stats['chars_per_sec']}cps")
            penalty += 1.0

    needs_retry = penalty >= 0.75 or wer > max_wer or not ok_ac or not tail_clean
    return {
        "wer": wer,
        "transcript": hyp_text,
        "qaScore": round(max(0.0, 100.0 - penalty * 12.0), 1),
        "qaPenalty": round(penalty, 2),
        "qaFlags": flags,
        "needsRetry": needs_retry,
        "tailClean": tail_clean,
        "f0Med": fp["f0_med"],
        "f0ShiftSemitones": f0_shift_st,
        "timbreSim": timbre_sim,
        "maxPauseMs": fp["max_pause_ms"],
        **stats,
    }


# ---------------------------------------------------------------------------
# Profile, Biological Anchor & Derived Emotion Prompt Resolution
# ---------------------------------------------------------------------------

def resolve_vox_spec(spk: str, emotion: str, profiles: dict[str, Any], anchors_dir: Path) -> dict[str, Any]:
    """
    Strictly resolves ONE canonical biological anchor (`anchorPath`) for timbre lock,
    plus an optional timbre-locked derived emotion prompt (`derivedPrompt`) cloned FROM
    that biological anchor. Never swaps `anchorPath` to a separate VoiceDesign seed.
    """
    prof = profiles.get(spk) or profiles.get("narrator") or {}
    v = prof.get("voxcpm2") or {}
    q = prof.get("qwen3") or {}
    emo_map = v.get("emotionInstructs") or {}

    instruct = emo_map.get(emotion) or v.get("defaultInstruct") or q.get("voiceDesignInstruct") or (
        "Natural adult English voice, understated close-mic delivery."
    )
    anchor_file = v.get("anchorFile") or q.get("anchorFile") or f"{spk}.wav"
    anchor_instruct = v.get("anchorInstruct") or q.get("voiceDesignInstruct") or instruct
    anchor_text = v.get("anchorText") or q.get("anchorText") or ""
    anchor_seed = int(v.get("seed", q.get("seed", 14190)))
    anchor_sha = v.get("anchorSha256")

    derived_map = v.get("derivedEmotionPrompts") or {}
    derived_def = derived_map.get(emotion)
    derived_prompt = None
    if isinstance(derived_def, dict) and derived_def.get("promptFile"):
        derived_prompt = {
            "promptKey": derived_def["promptFile"],
            "promptPath": anchors_dir / derived_def["promptFile"],
            "promptText": derived_def.get("promptText") or anchor_text,
            "promptSha256": derived_def.get("promptSha256"),
            "instruct": derived_def.get("instruct") or instruct,
            "seed": int(derived_def.get("seed", anchor_seed + 10000)),
            "parentAnchorKey": anchor_file,
            "parentAnchorPath": anchors_dir / anchor_file,
        }

    return {
        "speaker": spk,
        "anchorKey": anchor_file,
        "anchorPath": anchors_dir / anchor_file,
        "anchorSha256": anchor_sha,
        "anchorInstruct": anchor_instruct,
        "anchorText": anchor_text,
        "anchorSeed": anchor_seed,
        "derivedPrompt": derived_prompt,
        "promptPath": derived_prompt["promptPath"] if derived_prompt else (anchors_dir / anchor_file),
        "promptText": derived_prompt["promptText"] if derived_prompt else anchor_text,
        "instruct": instruct,
        "ffmpegFilter": prof.get("ffmpegFilter", "highpass=f=80,lowpass=f=12000"),
    }


def ensure_biological_anchors(
    model: Any,
    anchor_specs: dict[str, dict[str, Any]],
    *,
    timesteps: int,
    cfg_value: float,
    force_anchors: bool,
    require_committed: bool,
) -> None:
    if not anchor_specs:
        return
    anchors_dir = next(iter(anchor_specs.values()))["anchorPath"].parent
    anchors_dir.mkdir(parents=True, exist_ok=True)

    missing = [
        k for k, spec in anchor_specs.items()
        if force_anchors or not spec["anchorPath"].exists() or spec["anchorPath"].stat().st_size < 4096
    ]
    if missing and require_committed and not force_anchors:
        raise RuntimeError(
            f"[voxcpm2] Missing committed biological voice anchor(s) in {anchors_dir}: {missing}. "
            "Silent anchor auto-generation is disabled (`requireCommittedAnchors: true`) to prevent cast drift. "
            "Restore the locked WAVs into assets/voice-anchors/ or explicitly pass --force-anchors."
        )

    # Verify locked SHA-256 on existing biological anchors when configured
    if not force_anchors:
        for key, spec in anchor_specs.items():
            expected_sha = spec.get("anchorSha256")
            if expected_sha and spec["anchorPath"].exists():
                actual_sha = sha256_file_short(spec["anchorPath"])
                if actual_sha != expected_sha:
                    raise RuntimeError(
                        f"[voxcpm2] Biological anchor SHA mismatch for {key}: disk={actual_sha} != locked={expected_sha}. "
                        "Refusing to synthesize with mismatched voice identity (update anchorSha256 intentionally if recasting)."
                    )

    if not missing:
        print(f"[voxcpm2] All {len(anchor_specs)} committed biological anchor(s) verified in {anchors_dir}.", flush=True)
        return

    print(f"[voxcpm2] Generating {len(missing)} biological anchor(s) via VoiceDesign: {missing}", flush=True)
    for key in missing:
        spec = anchor_specs[key]
        mx.random.seed(spec["anchorSeed"])
        t0 = time.perf_counter()
        res = next(
            model.generate(
                text=spec["anchorText"],
                instruct=spec["anchorInstruct"],
                inference_timesteps=max(timesteps, 14),
                cfg_value=cfg_value,
                warmup_patches=1,
                max_tokens=max(320, int(len(spec["anchorText"]) * 4.5) + 120),
            )
        )
        wav = trim_edge_silence(np.array(res.audio, dtype=np.float32).reshape(-1), int(res.sample_rate))
        sf.write(spec["anchorPath"], wav, int(res.sample_rate))
        stats = analyze_audio(wav, int(res.sample_rate), spec["anchorText"])
        print(
            f"[voxcpm2] Biological anchor {key:30s} -> dur={stats['duration_s']:.2f}s "
            f"| sha={sha256_file_short(spec['anchorPath'])} | gen={time.perf_counter() - t0:.2f}s",
            flush=True,
        )
        mx.clear_cache()


def synthesize_one_line(
    model: Any,
    *,
    text: str,
    seed: int,
    ref_audio_path: Path,
    instruct: str | None,
    timesteps: int,
    cfg_value: float,
    warmup_patches: int,
    prompt_audio_path: Path | None = None,
    prompt_text: str | None = None,
) -> tuple[np.ndarray, int, float]:
    mx.random.seed(seed)
    t0 = time.perf_counter()
    kwargs: dict[str, Any] = {
        "text": text,
        "ref_audio": str(ref_audio_path),  # ALWAYS file path str so VoxCPM2 resamples to 16kHz
        "inference_timesteps": timesteps,
        "cfg_value": cfg_value,
        "warmup_patches": 0 if prompt_audio_path is not None else warmup_patches,
        "max_tokens": max(240, min(1400, int(len(text) * 4.5) + 120)),
    }
    if instruct and prompt_audio_path is None:
        kwargs["instruct"] = instruct
    if prompt_audio_path is not None and prompt_text is not None:
        kwargs["prompt_audio"] = str(prompt_audio_path)
        kwargs["prompt_text"] = prompt_text

    res = next(model.generate(**kwargs))
    gen_dt = time.perf_counter() - t0
    wav = np.array(res.audio, dtype=np.float32).reshape(-1)
    sr = int(res.sample_rate)
    mx.clear_cache()
    return wav, sr, gen_dt


def ensure_derived_emotion_prompts(
    model_id: str,
    stt_model_id: str,
    derived_specs: dict[str, dict[str, Any]],
    anchor_fps: dict[str, dict[str, Any]],
    *,
    timesteps: int,
    cfg_value: float,
    force_prompts: bool,
    cfg: dict[str, Any],
) -> None:
    """
    Generate missing timbre-locked derived emotion prompt WAVs (e.g. prompts/sibling_primary_clipped.wav)
    strictly cloned FROM the speaker's single biological anchor (`ref_audio = parentAnchorPath`,
    `instruct = derived.instruct`), generating 4 candidates and picking the highest-similarity,
    cleanest-phrasing take verified by Parakeet STT.
    """
    missing = [
        k for k, dp in derived_specs.items()
        if force_prompts or not dp["promptPath"].exists() or dp["promptPath"].stat().st_size < 4096
    ]
    if not missing:
        if derived_specs:
            print(f"[voxcpm2] All {len(derived_specs)} derived emotion prompt(s) ready.", flush=True)
        return

    print(f"[voxcpm2] Synthesizing {len(missing)} timbre-locked derived emotion prompt(s) (4 candidates each): {missing}", flush=True)
    tmp_p = Path(tempfile.mkdtemp(prefix="i1419_derived_prompts_"))
    try:
        model = load_model(model_id)
        cand_map: dict[str, list[tuple[Path, np.ndarray, int]]] = {}
        for key in missing:
            dp = derived_specs[key]
            dp["promptPath"].parent.mkdir(parents=True, exist_ok=True)
            cand_map[key] = []
            for c_idx in range(4):
                c_seed = dp["seed"] + c_idx * 97
                c_cfg = cfg_value + (0.0 if c_idx == 0 else (0.15 if c_idx == 1 else (-0.15 if c_idx == 2 else 0.1)))
                wav, sr, _ = synthesize_one_line(
                    model,
                    text=dp["promptText"],
                    seed=c_seed,
                    ref_audio_path=dp["parentAnchorPath"],  # Cloned FROM single biological anchor!
                    instruct=dp["instruct"],
                    timesteps=max(timesteps, 14),
                    cfg_value=c_cfg,
                    warmup_patches=1,
                )
                trimmed = trim_edge_silence(wav, sr)
                cp = tmp_p / f"{Path(key).stem}_c{c_idx}.wav"
                sf.write(cp, trimmed, sr)
                cand_map[key].append((cp, trimmed, sr))
        del model
        gc.collect()
        mx.clear_cache()

        stt_model = load_stt(stt_model_id)
        for key in missing:
            dp = derived_specs[key]
            parent_fp = anchor_fps[dp["parentAnchorKey"]]
            best = None
            for c_idx, (cp, trimmed, sr) in enumerate(cand_map[key]):
                hyp, _, last_end = transcribe_with_timestamps(stt_model, cp)
                sc = score_candidate(
                    wav=trimmed,
                    sr=sr,
                    spoken_text=dp["promptText"],
                    hyp_text=hyp,
                    last_word_end_s=last_end,
                    anchor_fp=parent_fp,
                    cfg=cfg,
                )
                # Strongly reward high timbre similarity to biological anchor for derived prompts
                rank_cost = sc["qaPenalty"] + (1.0 - sc["timbreSim"]) * 18.0 + sc["f0ShiftSemitones"] * 0.45
                if best is None or rank_cost < best[0]:
                    best = (rank_cost, c_idx, trimmed, sr, sc)
            assert best is not None
            _, best_idx, best_wav, best_sr, best_sc = best
            sf.write(dp["promptPath"], best_wav, best_sr)
            print(
                f"[voxcpm2] Derived prompt {key:36s} (cand #{best_idx+1}/4) -> "
                f"dur={best_sc['duration_s']:.2f}s | wer={best_sc['wer']:.3f} | "
                f"timbreSim={best_sc['timbreSim']:.3f} | f0Shift={best_sc['f0ShiftSemitones']:.1f}st | "
                f"sha={sha256_file_short(dp['promptPath'])}",
                flush=True,
            )
        del stt_model
        gc.collect()
        mx.clear_cache()
    finally:
        shutil.rmtree(tmp_p, ignore_errors=True)


# ---------------------------------------------------------------------------
# Main Batch + Multi-Take Parakeet Prosody/Acoustic QA Pipeline
# ---------------------------------------------------------------------------

def synthesize_batch(
    job_path: Path,
    *,
    force_anchors: bool = False,
    force_prompts: bool = False,
    skip_stt_qa: bool = False,
    no_continuation: bool = False,
    multi_take: int = 1,
    seed_offset: int = 0,
) -> None:
    job = json.loads(job_path.read_text(encoding="utf-8"))
    tasks: list[dict[str, Any]] = job.get("tasks", [])
    if not tasks:
        print("[voxcpm2] No pending lines to synthesize.", flush=True)
        return

    cfg: dict[str, Any] = job.get("voxcpm2Config", {})
    profiles: dict[str, Any] = job.get("profiles", {})
    anchors_dir = Path(job.get("anchorsDir", "assets/voice-anchors"))

    model_id = cfg.get("model", "mlx-community/VoxCPM2-8bit")
    timesteps = int(cfg.get("inferenceTimesteps", 10))
    cfg_value = float(cfg.get("cfgValue", 2.0))
    warmup_patches = int(cfg.get("warmupPatches", 1))
    cache_limit_mb = int(cfg.get("cacheLimitMb", 2048))
    bitrate = str(cfg.get("deliveryBitrate", cfg.get("bitrate", "64k")))
    target_sr = int(cfg.get("deliverySampleRate", cfg.get("sampleRate", 24000)))
    target_lufs = float(cfg.get("targetLufs", -17.0))
    anchor_lock_mode = bool(cfg.get("anchorLockMode", True))
    require_committed = bool(cfg.get("requireCommittedAnchors", True))
    stt_model_id = cfg.get("sttQaModel", "mlx-community/parakeet-tdt-0.6b-v3")
    stt_max_retries = int(cfg.get("sttQaMaxRetries", 3))
    initial_takes = max(1, min(5, int(multi_take)))

    mx.set_cache_limit(cache_limit_mb * 1024 * 1024)
    mx.reset_peak_memory()

    anchor_specs: dict[str, dict[str, Any]] = {}
    derived_specs: dict[str, dict[str, Any]] = {}
    task_specs: dict[str, dict[str, Any]] = {}
    for t in tasks:
        spec = resolve_vox_spec(t["speaker"], t.get("emotion", "neutral"), profiles, anchors_dir)
        task_specs[t["lineId"]] = spec
        if spec["anchorKey"] not in anchor_specs:
            anchor_specs[spec["anchorKey"]] = spec
        dp = spec.get("derivedPrompt")
        if dp and dp["promptKey"] not in derived_specs:
            derived_specs[dp["promptKey"]] = dp

    # Verify/create committed biological anchors first
    if force_anchors or any(not s["anchorPath"].exists() for s in anchor_specs.values()):
        model_a = load_model(model_id)
        ensure_biological_anchors(
            model_a, anchor_specs,
            timesteps=timesteps, cfg_value=cfg_value,
            force_anchors=force_anchors, require_committed=require_committed,
        )
        del model_a
        gc.collect()
        mx.clear_cache()
    else:
        ensure_biological_anchors(
            None, anchor_specs,
            timesteps=timesteps, cfg_value=cfg_value,
            force_anchors=False, require_committed=require_committed,
        )

    # Precompute acoustic fingerprints for all canonical biological anchors
    anchor_fps: dict[str, dict[str, Any]] = {}
    for a_key, spec in anchor_specs.items():
        a_wav, a_sr = sf.read(spec["anchorPath"], dtype="float32")
        if a_wav.ndim > 1:
            a_wav = a_wav.mean(axis=1)
        anchor_fps[a_key] = compute_acoustic_fingerprint(a_wav, int(a_sr))
        print(
            f"[voxcpm2] Biological anchor fingerprint {a_key:32s}: "
            f"f0_med={anchor_fps[a_key]['f0_med']:.1f}Hz | sha={sha256_file_short(spec['anchorPath'])}",
            flush=True,
        )

    # Generate any missing timbre-locked derived emotion prompts (cloned FROM single biological anchor)
    if derived_specs:
        ensure_derived_emotion_prompts(
            model_id, stt_model_id, derived_specs, anchor_fps,
            timesteps=timesteps, cfg_value=cfg_value,
            force_prompts=force_prompts, cfg=cfg,
        )

    print(
        f"[voxcpm2] Loading {model_id} for {len(tasks)} pending line(s) "
        f"(initial_takes={initial_takes}, max_qa_retries={stt_max_retries})...",
        flush=True,
    )
    t_load = time.perf_counter()
    model = load_model(model_id)
    print(
        f"[voxcpm2] Loaded in {time.perf_counter() - t_load:.2f}s | MLX active={mx.get_active_memory()/1e9:.2f}GB",
        flush=True,
    )

    tmp_dir = Path(tempfile.mkdtemp(prefix="i1419_vox_raw_"))
    t_start = time.perf_counter()
    acoustic_retries = 0
    qa_retries = 0
    # Store candidate takes per lineId: list of {take_idx, wav_path, sr, gen_s}
    all_takes: dict[str, list[dict[str, Any]]] = {t["lineId"]: [] for t in tasks}
    records: dict[str, dict[str, Any]] = {}

    def synth_text_for_task(task: dict[str, Any]) -> str:
        if task.get("isCutoff") and task.get("cutoffFullText"):
            return str(task["cutoffFullText"])
        return str(task["spokenText"])

    def generate_candidate(model_obj: Any, task: dict[str, Any], take_idx: int) -> dict[str, Any]:
        lid = task["lineId"]
        spk = task["speaker"]
        emo = task.get("emotion", "neutral")
        spec = task_specs[lid]
        synth_text = synth_text_for_task(task)

        eff_idx = take_idx + seed_offset
        seed_salt = f"voxcpm2:{spk}:{emo}:{lid}" if eff_idx == 0 else f"voxcpm2:take{eff_idx}:{spk}:{emo}:{lid}"
        seed = deterministic_seed(seed_salt)
        # Mild CFG & timestep schedule across candidates to break bad prosody attractors without voice drift
        cfg_schedule = [cfg_value, min(2.25, cfg_value + 0.15), max(1.80, cfg_value - 0.15), min(2.35, cfg_value + 0.25), cfg_value]
        take_cfg = cfg_schedule[eff_idx % len(cfg_schedule)]
        take_steps = timesteps if eff_idx == 0 else max(timesteps, 12)

        if anchor_lock_mode and spec["promptText"]:
            prompt_audio_for_line = spec["promptPath"]
            prompt_text_for_line = spec["promptText"]
            instruct_for_line = None
            warmup_for_line = 0
        else:
            prompt_audio_for_line = None
            prompt_text_for_line = None
            instruct_for_line = spec["instruct"]
            warmup_for_line = warmup_patches

        wav, sr, gen_dt = synthesize_one_line(
            model_obj,
            text=synth_text,
            seed=seed,
            ref_audio_path=spec["anchorPath"],  # ALWAYS single biological anchor!
            instruct=instruct_for_line,
            timesteps=take_steps,
            cfg_value=take_cfg,
            warmup_patches=warmup_for_line,
            prompt_audio_path=prompt_audio_for_line,
            prompt_text=prompt_text_for_line,
        )
        trimmed = trim_edge_silence(wav, sr)
        out_wav = tmp_dir / f"{lid}_t{take_idx}.wav"
        sf.write(out_wav, trimmed, sr)
        return {
            "takeIdx": take_idx,
            "wavPath": out_wav,
            "sr": sr,
            "gen_s": gen_dt,
            "cfg": take_cfg,
            "seed": seed,
        }

    try:
        # ------------------------------------------------------------------
        # Phase A: Synthesize initial_takes candidate(s) for each pending line
        # ------------------------------------------------------------------
        for idx, t in enumerate(tasks, start=1):
            lid = t["lineId"]
            synth_text = synth_text_for_task(t)
            for tk in range(initial_takes):
                cand = generate_candidate(model, t, tk)
                wav_c, sr_c = sf.read(cand["wavPath"], dtype="float32")
                st_c = analyze_audio(wav_c, int(sr_c), synth_text)
                ok_c, reason_c = is_audio_healthy(st_c, synth_text)
                if not ok_c and initial_takes == 1:
                    acoustic_retries += 1
                    print(f"[voxcpm2] Acoustic retry {lid} ({reason_c})...", flush=True)
                    cand_r = generate_candidate(model, t, 1)
                    all_takes[lid].append(cand)
                    all_takes[lid].append(cand_r)
                else:
                    all_takes[lid].append(cand)

            if idx % 10 == 0 or idx == len(tasks):
                elapsed = time.perf_counter() - t_start
                print(
                    f"[voxcpm2] Phase A synth {idx}/{len(tasks)} ({lid}, takes={len(all_takes[lid])}, "
                    f"avg={elapsed/idx:.2f}s/line)",
                    flush=True,
                )

        del model
        gc.collect()
        mx.clear_cache()

        # ------------------------------------------------------------------
        # Phase B & C: Parakeet Composite Prosody/Acoustic QA + Targeted Retries
        # ------------------------------------------------------------------
        def evaluate_takes(stt_obj: Any, target_tasks: list[dict[str, Any]], only_new_from_idx: int = 0) -> list[dict[str, Any]]:
            failing: list[dict[str, Any]] = []
            for t in target_tasks:
                lid = t["lineId"]
                spec = task_specs[lid]
                anchor_fp = anchor_fps[spec["anchorKey"]]
                is_cutoff = bool(t.get("isCutoff") and t.get("cutoffFullText") and t.get("cutoffAfterWord"))

                for cand in all_takes[lid]:
                    if "eval" in cand or cand["takeIdx"] < only_new_from_idx:
                        continue
                    wav, sr = sf.read(cand["wavPath"], dtype="float32")
                    sr = int(sr)
                    hyp, spans, last_end = transcribe_with_timestamps(stt_obj, cand["wavPath"])

                    if is_cutoff:
                        sliced, did_slice = slice_cutoff_audio(
                            wav, sr, t["spokenText"], str(t["cutoffAfterWord"]), spans
                        )
                        if did_slice:
                            sf.write(cand["wavPath"], sliced, sr)
                            wav = sliced
                            hyp, spans, last_end = transcribe_with_timestamps(stt_obj, cand["wavPath"])

                    ev = score_candidate(
                        wav=wav,
                        sr=sr,
                        spoken_text=t["spokenText"],
                        hyp_text=hyp,
                        last_word_end_s=last_end,
                        anchor_fp=anchor_fp,
                        cfg=cfg,
                        is_cutoff=is_cutoff,
                    )
                    cand["eval"] = ev

                best_cand = min(all_takes[lid], key=lambda c: c["eval"]["qaPenalty"])
                best_ev = best_cand["eval"]
                records[lid] = {
                    "lineId": lid,
                    "speaker": t["speaker"],
                    "emotion": t.get("emotion", "neutral"),
                    "anchor": spec["anchorKey"],
                    "prompt": spec["derivedPrompt"]["promptKey"] if spec["derivedPrompt"] else spec["anchorKey"],
                    "bestCand": best_cand,
                    "takeUsed": best_cand["takeIdx"] + 1,
                    "takesTried": len(all_takes[lid]),
                    "gen_s": round(sum(c["gen_s"] for c in all_takes[lid]), 2),
                    **best_ev,
                }
                if best_ev["needsRetry"]:
                    failing.append(t)
            return failing

        if not skip_stt_qa:
            print(f"[voxcpm2] Loading Parakeet STT QA ({stt_model_id})...", flush=True)
            t_stt = time.perf_counter()
            stt_model = load_stt(stt_model_id)
            print(f"[voxcpm2] Parakeet loaded in {time.perf_counter() - t_stt:.2f}s", flush=True)
            failed_tasks = evaluate_takes(stt_model, tasks)
            del stt_model
            gc.collect()
            mx.clear_cache()

            for round_idx in range(1, stt_max_retries + 1):
                if not failed_tasks:
                    break
                print(
                    f"[voxcpm2] QA Retry Round {round_idx}/{stt_max_retries}: "
                    f"{len(failed_tasks)}/{len(tasks)} line(s) flagged (prosody/WER/tail/timbre)...",
                    flush=True,
                )
                model = load_model(model_id)
                for t in failed_tasks:
                    lid = t["lineId"]
                    next_take_idx = len(all_takes[lid])
                    qa_retries += 1
                    all_takes[lid].append(generate_candidate(model, t, next_take_idx))
                del model
                gc.collect()
                mx.clear_cache()

                stt_model = load_stt(stt_model_id)
                prev_penalties = {t["lineId"]: records[t["lineId"]]["qaPenalty"] for t in failed_tasks}
                still_failing = evaluate_takes(stt_model, failed_tasks)
                for t in failed_tasks:
                    lid = t["lineId"]
                    old_p = prev_penalties[lid]
                    new_p = records[lid]["qaPenalty"]
                    status = "PASS" if not records[lid]["needsRetry"] else f"FLAGS={records[lid]['qaFlags']}"
                    if new_p < old_p:
                        print(f"  [qa-r{round_idx}] {lid}: penalty {old_p:.2f} -> {new_p:.2f} ({status})", flush=True)
                    else:
                        print(f"  [qa-r{round_idx}] {lid}: kept prior {old_p:.2f} ({status})", flush=True)
                del stt_model
                gc.collect()
                mx.clear_cache()
                failed_tasks = still_failing
        else:
            for t in tasks:
                lid = t["lineId"]
                spec = task_specs[lid]
                cand = all_takes[lid][0]
                wav, sr = sf.read(cand["wavPath"], dtype="float32")
                st = analyze_audio(wav, int(sr), t["spokenText"])
                records[lid] = {
                    "lineId": lid,
                    "speaker": t["speaker"],
                    "emotion": t.get("emotion", "neutral"),
                    "anchor": spec["anchorKey"],
                    "prompt": spec["derivedPrompt"]["promptKey"] if spec["derivedPrompt"] else spec["anchorKey"],
                    "bestCand": cand,
                    "takeUsed": 1,
                    "takesTried": len(all_takes[lid]),
                    "gen_s": round(cand["gen_s"], 2),
                    "qaScore": None,
                    "qaPenalty": None,
                    "qaFlags": [],
                    **st,
                }

        # ------------------------------------------------------------------
        # Phase D: Encode Winning Takes with Short-Clip-Safe -17 LUFS Loudnorm
        # ------------------------------------------------------------------
        print(f"[voxcpm2] Encoding {len(tasks)} winning take(s) -> {target_sr} Hz / {bitrate} mono MP3...", flush=True)
        for t in tasks:
            lid = t["lineId"]
            rec = records[lid]
            best_cand = rec["bestCand"]
            wav, sr = sf.read(best_cand["wavPath"], dtype="float32")
            lufs = encode_mp3_clean(
                wav,
                int(sr),
                t["outPath"],
                task_specs[lid]["ffmpegFilter"],
                bitrate=bitrate,
                target_sr=target_sr,
                target_lufs=target_lufs,
            )
            rec["lufs"] = lufs

        total_elapsed = time.perf_counter() - t_start
        total_dur = sum(r["duration_s"] for r in records.values())
        wers = [r["wer"] for r in records.values() if isinstance(r.get("wer"), (int, float))]
        avg_wer = round(sum(wers) / len(wers), 4) if wers else None
        flagged_final = [r["lineId"] for r in records.values() if r.get("needsRetry")]

        peak_mlx_gb = round(mx.get_peak_memory() / 1e9, 2)
        peak_rss_gb = round(resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1e9, 2)
        wer_str = f" | avg_wer={avg_wer:.3f} (flagged_after_retries={len(flagged_final)})" if avg_wer is not None else ""
        print(
            f"[voxcpm2] COMPLETE: {len(records)} lines ({total_dur:.1f}s audio) in {total_elapsed:.1f}s "
            f"({total_elapsed/max(1, len(records)):.2f}s/line, acoustic_retries={acoustic_retries}, "
            f"qa_retries={qa_retries}{wer_str}) | MLX peak={peak_mlx_gb}GB | RSS peak={peak_rss_gb}GB",
            flush=True,
        )
        if flagged_final:
            print(f"[voxcpm2] Lines still carrying QA flags after retries: {flagged_final}", flush=True)

        report_path = job.get("reportPath")
        if report_path:
            clean_lines = []
            for t in tasks:
                r = dict(records[t["lineId"]])
                r.pop("bestCand", None)
                clean_lines.append(r)
            Path(report_path).write_text(
                json.dumps(
                    {
                        "model": model_id,
                        "completed": len(records),
                        "acoustic_retries": acoustic_retries,
                        "qa_retries": qa_retries,
                        "avg_wer": avg_wer,
                        "flagged_lines": flagged_final,
                        "total_audio_s": round(total_dur, 2),
                        "total_wall_s": round(total_elapsed, 2),
                        "avg_s_per_line": round(total_elapsed / max(1, len(records)), 2),
                        "mlx_peak_gb": peak_mlx_gb,
                        "rss_peak_gb": peak_rss_gb,
                        "lines": clean_lines,
                    },
                    indent=2,
                ),
                encoding="utf-8",
            )
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Local VoxCPM2-8bit + Parakeet Prosody/Acoustic QA worker")
    parser.add_argument("--jobs", required=True, help="Path to JSON synthesis job manifest")
    parser.add_argument("--force-anchors", action="store_true", help="Explicitly regenerate biological anchor WAVs")
    parser.add_argument("--force-prompts", action="store_true", help="Regenerate derived emotion prompt WAVs")
    parser.add_argument("--skip-stt-qa", action="store_true", help="Skip Parakeet STT + prosody QA pass")
    parser.add_argument("--no-continuation", action="store_true", help="Legacy flag (continuation disabled under anchorLockMode)")
    parser.add_argument("--multi-take", type=int, default=1, help="Number of up-front candidate takes per line (1..5)")
    parser.add_argument("--seed-offset", type=int, default=0, help="Offset candidate seed indices to explore fresh takes on manual retakes")
    args = parser.parse_args()
    synthesize_batch(
        Path(args.jobs),
        force_anchors=args.force_anchors,
        force_prompts=args.force_prompts,
        skip_stt_qa=args.skip_stt_qa,
        no_continuation=args.no_continuation,
        multi_take=args.multi_take,
        seed_offset=args.seed_offset,
    )


if __name__ == "__main__":
    main()

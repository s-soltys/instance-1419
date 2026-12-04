/**
 * Shared deterministic Voice QA rules (WER, onset/tail checks, punctuation & clause-boundary
 * alignment, and cut-off hygiene) used by audit-voices.mjs, lint-narrative.mjs,
 * export-playscript.mjs, and unit tests.
 */

const CONTRACTIONS = new Map([
  ["don't", 'do not'],
  ["doesn't", 'does not'],
  ["didn't", 'did not'],
  ["won't", 'will not'],
  ["can't", 'cannot'],
  ["isn't", 'is not'],
  ["aren't", 'are not'],
  ["wasn't", 'was not'],
  ["weren't", 'were not'],
  ["haven't", 'have not'],
  ["hasn't", 'has not'],
  ["hadn't", 'had not'],
  ["wouldn't", 'would not'],
  ["couldn't", 'could not'],
  ["shouldn't", 'should not'],
  ["you're", 'you are'],
  ["we're", 'we are'],
  ["they're", 'they are'],
  ["i'm", 'i am'],
  ["it's", 'it is'],
  ["that's", 'that is'],
  ["there's", 'there is'],
  ["here's", 'here is'],
  ["what's", 'what is'],
  ["who's", 'who is'],
  ["nobody's", 'nobody is'],
  ["someone's", 'someone is'],
  ["everything's", 'everything is'],
  ["i've", 'i have'],
  ["you've", 'you have'],
  ["we've", 'we have'],
  ["they've", 'they have'],
  ["i'll", 'i will'],
  ["you'll", 'you will'],
  ["we'll", 'we will'],
  ["they'll", 'they will'],
  ["i'd", 'i would'],
  ["you'd", 'you would'],
  ["we'd", 'we would'],
  ["they'd", 'they would'],
  ["let's", 'let us'],
  ["all right", 'alright'],
  ["hold onto", 'hold on to'],
  ["a cross", 'across'],
]);

const ONES = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const TENS = {
  20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty',
  60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety',
};

function intToWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    return r === 0 ? TENS[t] : `${TENS[t]} ${ONES[r]}`;
  }
  if (n === 100) return 'one hundred';
  return String(n);
}

const SPECIAL_NUMBERS = [
  [/\b41802\b/g, 'forty one thousand eight hundred and two'],
  [/\b41000\b/g, 'forty one thousand'],
  [/\b1417\b/g, 'one thousand four hundred and seventeen'],
  [/\b1400\b/g, 'fourteen hundred'],
  [/\bj1419a\b/gi, 'j fourteen nineteen a'],
  [/\bj1419\b/gi, 'j fourteen nineteen'],
  [/\b1419a\b/gi, 'fourteen nineteen a'],
  [/\b1419\b/g, 'fourteen nineteen'],
  [/\b1420\b/g, 'fourteen twenty'],
  [/\b1418\b/g, 'fourteen eighteen'],
  [/\b1411\b/g, 'fourteen eleven'],
  [/\b1406\b/g, 'fourteen oh six'],
  [/\b0812\b/g, 'oh eight twelve'],
  [/\b6:30\b/g, 'six thirty'],
];

// Spoken words allowed to be followed by comma instead of period without counting as sentence collapse
const SHORT_INTERJECTION_OPENERS = new Set([
  'no', 'yes', 'right', 'sure', 'good', 'okay', 'alright', 'hey', 'hi', 'well',
  'wait', 'easy', 'close', 'smart', 'noted', 'confirmed', 'copy', 'same', 'deal',
  'logged', 'understood', 'careful', 'honestly', 'shh', 'sorry',
]);

export function normalizeWordsForWer(text) {
  if (!text) return [];
  let s = String(text).toLowerCase();
  s = s.replace(/(\d),(?=\d)/g, '$1');
  s = s.replace(/(\d+)%/g, '$1 percent');
  s = s.replace(/[’]/g, "'").replace(/[—–-]/g, ' ');
  for (const [k, v] of CONTRACTIONS.entries()) {
    s = s.replace(new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g'), v);
  }
  for (const [rx, rep] of SPECIAL_NUMBERS) {
    s = s.replace(rx, rep);
  }
  s = s.replace(/\b(\d{1,3})\b/g, (_, d) => {
    const n = Number.parseInt(d, 10);
    return n <= 100 ? intToWords(n) : d;
  });
  s = s.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return s ? s.split(' ') : [];
}

export function computeWer(refText, hypText) {
  const ref = normalizeWordsForWer(refText);
  const hyp = normalizeWordsForWer(hypText);
  if (ref.length === 0) return hyp.length === 0 ? 0 : 1;
  const n = ref.length;
  const m = hyp.length;
  let dp = Array.from({ length: m + 1 }, (_, j) => j);
  for (let i = 1; i <= n; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= m; j++) {
      const cur = dp[j];
      if (ref[i - 1] === hyp[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = cur;
    }
  }
  return Number((dp[m] / n).toFixed(3));
}

export function hasOnsetDrop(refText, hypText) {
  const ref = normalizeWordsForWer(refText);
  const hyp = normalizeWordsForWer(hypText);
  if (ref.length < 2 || hyp.length === 0) {
    return ref.length >= 1 && hyp.length === 0;
  }
  return hyp.length < ref.length && hyp[0] !== ref[0] && hyp[0] === ref[1];
}

export function hasTrailingExtraWords(refText, hypText) {
  const ref = normalizeWordsForWer(refText);
  const hyp = normalizeWordsForWer(hypText);
  if (ref.length === 0 || hyp.length <= ref.length) return false;
  // Check if ref's final 2 words appear earlier in hyp followed by extra trailing words
  const tail = ref.slice(-Math.min(2, ref.length));
  for (let i = Math.max(0, ref.length - 3); i <= hyp.length - tail.length - 1; i++) {
    let match = true;
    for (let k = 0; k < tail.length; k++) {
      if (hyp[i + k] !== tail[k]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

/**
 * Tokenizes a punctuated text into word tokens paired with the trailing punctuation
 * immediately following each word: 'stop' (. ? !), 'semi' (; :), 'comma' (,), or 'none'.
 */
function tokenizeWithPunct(text) {
  if (!text) return [];
  let s = String(text)
    .replace(/(\d),(?=\d)/g, '$1')
    .replace(/(\d+)%/g, '$1 percent')
    .replace(/[’]/g, "'")
    .replace(/\.\.\./g, ', ')
    .replace(/[—–]/g, ', ');
  for (const [rx, rep] of SPECIAL_NUMBERS) {
    s = s.replace(rx, rep);
  }
  s = s.replace(/\b(\d{1,3})\b/g, (_, d) => {
    const n = Number.parseInt(d, 10);
    return n <= 100 ? intToWords(n) : d;
  });

  const tokens = [];
  const rawParts = s.trim().split(/\s+/);
  for (const raw of rawParts) {
    if (!raw) continue;
    const punctMatch = raw.match(/([.?!;:,]+)["'”’)]*$/);
    const punctRaw = punctMatch ? punctMatch[1] : '';
    let punct = 'none';
    if (/[?]/.test(punctRaw)) punct = 'question';
    else if (/[.!]/.test(punctRaw)) punct = 'stop';
    else if (/[;:]/.test(punctRaw)) punct = 'semi';
    else if (/[,]/.test(punctRaw)) punct = 'comma';

    const cleanWords = raw
      .replace(/^["'“‘(]+|["'”’).,!?;:]+$/g, '')
      .replace(/-/g, ' ')
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.replace(/[^a-z0-9']/g, ''))
      .filter(Boolean);

    for (let i = 0; i < cleanWords.length; i++) {
      const w = cleanWords[i];
      const expanded = (CONTRACTIONS.get(w) ?? w).split(' ');
      for (let j = 0; j < expanded.length; j++) {
        const isLast = i === cleanWords.length - 1 && j === expanded.length - 1;
        tokens.push({ word: expanded[j], punct: isLast ? punct : 'none' });
      }
    }
  }
  return tokens;
}

/**
 * Align two token lists using Needleman-Wunsch so we can compare spoken punctuation
 * word-by-word between reference spokenText and Parakeet's raw punctuated transcript.
 */
function alignTokens(refToks, hypToks) {
  const n = refToks.length;
  const m = hypToks.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = refToks[i - 1].word === hypToks[j - 1].word ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  const pairs = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      dp[i][j] === dp[i - 1][j - 1] + (refToks[i - 1].word === hypToks[j - 1].word ? 0 : 1)
    ) {
      pairs.push([i - 1, j - 1]);
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      pairs.push([i - 1, -1]);
      i--;
    } else {
      pairs.push([-1, j - 1]);
      j--;
    }
  }
  pairs.reverse();
  return pairs;
}

/**
 * Compare reference spokenText against Parakeet's punctuated sttTranscript.
 * Returns structured issues catching dropped questions, bogus questions,
 * swallowed periods, period migration across words, false mid-clause stops,
 * and trailing hallucinations.
 */
export function analyzePunctuationAlignment(refText, hypText, { isCutoff = false } = {}) {
  const issues = [];
  if (!hypText || !String(hypText).trim()) {
    return { issues: [], severity: 'ok', penalty: 0 };
  }

  if (hasOnsetDrop(refText, hypText)) {
    issues.push({ code: 'ONSET_DROP', severity: 'error', detail: 'Opening word clipped/dropped' });
  }
  if (hasTrailingExtraWords(refText, hypText)) {
    issues.push({
      code: 'TRAILING_HALLUCINATION',
      severity: 'error',
      detail: 'Extra hallucinated word(s) spoken past end of line',
    });
  }

  const refToks = tokenizeWithPunct(refText);
  const hypToks = tokenizeWithPunct(hypText);
  if (refToks.length === 0 || hypToks.length === 0) {
    return { issues, severity: issues.length ? 'error' : 'ok', penalty: issues.length * 2.0 };
  }

  const refQuestions = refToks.filter((t) => t.punct === 'question').length;
  const hypQuestions = hypToks.filter((t) => t.punct === 'question').length;
  if (!isCutoff && refQuestions > hypQuestions) {
    issues.push({
      code: 'DROPPED_QUESTION',
      severity: 'error',
      detail: `Question inflection lost (${refQuestions} '?' in script vs ${hypQuestions} in STT)`,
    });
  } else if (!isCutoff && hypQuestions > refQuestions) {
    // Only flag bogus question if it's NOT on a trailing sentence-ending word after a comma/clause
    const extraQIdx = hypToks.findIndex((t, idx) => t.punct === 'question' && idx < hypToks.length - 1);
    issues.push({
      code: 'EXTRA_QUESTION',
      severity: extraQIdx >= 0 ? 'error' : 'warn',
      detail: `Unexpected rising question cadence (${refQuestions} '?' in script vs ${hypQuestions} in STT)`,
    });
  }

  const pairs = alignTokens(refToks, hypToks);
  const isMajor = (p) => p === 'stop' || p === 'question';
  const isBreak = (p) => p === 'stop' || p === 'question' || p === 'semi';

  // Map each ref token index -> aligned hyp token index
  const refToHyp = new Map();
  for (const [ri, hi] of pairs) {
    if (ri >= 0 && hi >= 0) refToHyp.set(ri, hi);
  }

  // Catch migrated question marks (e.g., "Honestly? ... bearable." read as "Honestly, ... bearable?")
  if (!isCutoff && refQuestions > 0 && hypQuestions === refQuestions) {
    let migratedQ = false;
    for (let ri = 0; ri < refToks.length; ri++) {
      if (refToks[ri].punct === 'question') {
        const hi = refToHyp.get(ri);
        if (hi === undefined || hypToks[hi].punct !== 'question') {
          migratedQ = true;
          break;
        }
      }
    }
    if (migratedQ) {
      issues.push({
        code: 'MIGRATED_QUESTION',
        severity: 'error',
        detail: 'Question inflection shifted onto the wrong clause/word',
      });
    }
  }

  // Collect internal sentence stops (excluding final token)
  const refInternalStops = [];
  for (let ri = 0; ri < refToks.length - 1; ri++) {
    if (isMajor(refToks[ri].punct)) refInternalStops.push(ri);
  }
  const hypInternalStopsOnRef = [];
  for (let ri = 0; ri < refToks.length - 1; ri++) {
    const hi = refToHyp.get(ri);
    if (hi !== undefined && hi < hypToks.length - 1 && isMajor(hypToks[hi].punct)) {
      hypInternalStopsOnRef.push(ri);
    }
  }

  const hypStopSet = new Set(hypInternalStopsOnRef);
  const refStopSet = new Set(refInternalStops);
  const matchedHypStops = new Set();

  // 1. Check every internal period/? in ref: was it kept, migrated 1-4 words away, or collapsed completely?
  let lastStopPos = -1;
  for (const ri of refInternalStops) {
    const clauseLen = ri - lastStopPos;
    lastStopPos = ri;
    if (hypStopSet.has(ri)) {
      matchedHypStops.add(ri);
      continue;
    }

    // Look for a migrated stop within +/- 4 words that wasn't already a ref stop
    let migratedTo = null;
    for (let delta = 1; delta <= 4; delta++) {
      for (const cand of [ri - delta, ri + delta]) {
        if (cand >= 0 && cand < refToks.length - 1 && hypStopSet.has(cand) && !refStopSet.has(cand)) {
          migratedTo = cand;
          break;
        }
      }
      if (migratedTo !== null) break;
    }

    if (migratedTo !== null) {
      matchedHypStops.add(migratedTo);
      const refWord = refToks[ri].word;
      const hypWord = refToks[migratedTo].word;
      // Benign opener migration like "Oh, good. You picked up." -> "Oh good, you picked up." handled below
      const isTinyOpener = clauseLen <= 2 && SHORT_INTERJECTION_OPENERS.has(refWord);
      if (!isTinyOpener) {
        issues.push({
          code: 'BOUNDARY_MIGRATION',
          severity: 'error',
          detail: `Sentence break shifted from "${refWord}." to "${hypWord}."`,
        });
      }
      continue;
    }

    // Check if it was a tiny 1-2 word opener (e.g., "No. I am..." read as "No, I am...")
    const hi = refToHyp.get(ri);
    const hypPunctHere = hi !== undefined ? hypToks[hi].punct : 'none';
    const refWord = refToks[ri].word;
    const isBenignTinyOpener =
      clauseLen <= 2 &&
      (SHORT_INTERJECTION_OPENERS.has(refWord) || hypPunctHere === 'comma') &&
      refToks[ri].punct !== 'question';

    if (!isBenignTinyOpener) {
      issues.push({
        code: 'SENTENCE_COLLAPSE',
        severity: hypPunctHere === 'none' || clauseLen >= 4 ? 'error' : 'warn',
        detail: `Period after "${refWord}" swallowed (${hypPunctHere === 'none' ? 'run-on' : 'comma'})`,
      });
    }
  }

  // 2. Check extra stops inserted by STT where ref had NO stop
  let extraCommaStops = 0;
  for (const ri of hypInternalStopsOnRef) {
    if (refStopSet.has(ri) || matchedHypStops.has(ri)) continue;
    const refPunct = refToks[ri].punct;
    if (isBreak(refPunct)) continue; // semicolon/colon -> period is completely natural
    if (refPunct === 'none') {
      // Period inserted in the middle of a continuous clause with ZERO punctuation!
      // Ignore if next token is hyphenated/number quirk only when right beside a comma
      const prevPunct = ri > 0 ? refToks[ri - 1].punct : 'none';
      const nextPunct = ri + 1 < refToks.length ? refToks[ri + 1].punct : 'none';
      if (prevPunct === 'none' && nextPunct === 'none') {
        issues.push({
          code: 'FALSE_MID_CLAUSE_STOP',
          severity: 'error',
          detail: `Unprompted full stop inserted mid-clause after "${refToks[ri].word}"`,
        });
      } else {
        issues.push({
          code: 'FALSE_MID_CLAUSE_STOP',
          severity: 'warn',
          detail: `Unexpected stop near "${refToks[ri].word}"`,
        });
      }
    } else if (refPunct === 'comma') {
      extraCommaStops++;
    }
  }

  if (extraCommaStops >= 2) {
    issues.push({
      code: 'OVER_SEGMENTED_COMMAS',
      severity: 'warn',
      detail: `${extraCommaStops} commas spoken as hard full stops`,
    });
  } else if (extraCommaStops === 1) {
    issues.push({
      code: 'COMMA_HARD_STOP',
      severity: 'info',
      detail: '1 comma spoken with period-like stop',
    });
  }

  const hasError = issues.some((x) => x.severity === 'error');
  const hasWarn = issues.some((x) => x.severity === 'warn');
  const penalty = issues.reduce(
    (acc, x) => acc + (x.severity === 'error' ? 1.5 : x.severity === 'warn' ? 0.5 : 0.15),
    0
  );

  return {
    issues,
    severity: hasError ? 'error' : hasWarn ? 'warn' : 'ok',
    penalty: Number(penalty.toFixed(2)),
  };
}

export const CUTOFF_DANGLING_WORDS = new Set([
  'the', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'by', 'for', 'with', 'into', 'onto', 'over', 'from', 'just', 'my', 'your', 'our',
]);

export function endsWithCutoffDash(rawText) {
  const t = String(rawText ?? '').trim().replace(/["'”’]+$/, '').trim();
  return t.endsWith('—');
}

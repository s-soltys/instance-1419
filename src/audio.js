const clips = import.meta.glob('../assets/*.mp3', {
  eager: true,
  import: 'default',
})
export const media = (id) => clips['../assets/' + id + '.mp3']
const score = new Audio(),
  voice = new Audio()
score.loop = true
let muted = false,
  ctx,
  analyser,
  data,
  current = '',
  pending = false
export function unlock() {
  if (!ctx) {
    ctx = new AudioContext()
    analyser = ctx.createAnalyser()
    analyser.fftSize = 256
    data = new Uint8Array(analyser.frequencyBinCount)
    ctx
      .createMediaElementSource(voice)
      .connect(analyser)
      .connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
}
export function amplitude(i) {
  if (!analyser || voice.paused || muted) return 0
  if (i === 0) analyser.getByteFrequencyData(data)
  return (data[i] || 0) / 255
}
export function toggle() {
  muted = !muted
  voice.muted = score.muted = muted
  return muted
}
export function pause(flag) {
  if (flag) {
    pending = !voice.paused
    voice.pause()
    score.pause()
  } else {
    if (pending) voice.play().catch(() => {})
    if (current) score.play().catch(() => {})
  }
}
export function music(dream) {
  const id = dream ? 'dream_rhodes_cello' : 'mg_starlight_horizon'
  if (id === current) return
  current = id
  score.src = media(id)
  score.volume = 0.23
  score.play().catch(() => {})
}
export function speak(id) {
  voice.pause()
  voice.onended = null
  if (id) {
    voice.src = media(id)
    voice.volume = 1
    voice.play().catch(() => {})
  }
}
export function tone(f = 630, time = 0.075, level = 0.04, delay = 0) {
  if (!ctx || muted) return
  const osc = ctx.createOscillator(),
    gain = ctx.createGain(),
    start = ctx.currentTime + delay
  osc.frequency.value = f
  gain.gain.setValueAtTime(0.00001, start)
  gain.gain.exponentialRampToValueAtTime(level, start + 0.009)
  gain.gain.exponentialRampToValueAtTime(0.00001, start + time)
  osc.connect(gain).connect(ctx.destination)
  osc.start(start)
  osc.stop(start + time + 0.05)
}
export function lock() {
  tone(640, 0.32, 0.06)
  tone(960, 0.5, 0.05, 0.1)
}

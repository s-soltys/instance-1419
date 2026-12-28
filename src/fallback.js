// A transparent instrument plate for machines without a WebGL context.
export function fallback(canvas) {
  const g = canvas.getContext('2d')
  const { sin, cos, PI, min } = Math
  const tau = 2 * PI
  let stamp, last, start

  function disc(x, y, r, color) {
    g.beginPath()
    g.arc(x, y, r, 0, tau)
    g.fillStyle = color
    g.fill()
  }

  function bloom(x, y, r, color) {
    const glow = g.createRadialGradient(x, y, 0, x, y, r)
    glow.addColorStop(0, color)
    glow.addColorStop(1, color.slice(0, 7) + '00')
    disc(x, y, r, glow)
  }

  function stroke(color, width) {
    g.strokeStyle = color
    g.lineWidth = width
    g.stroke()
  }

  function ring(a, b, tilt, color, width = 0.003) {
    g.beginPath()
    g.ellipse(0, 0, a, b, tilt, 0, tau)
    stroke(color, width)
  }

  function eclipse(t, voice) {
    bloom(0, 0, 1.17, '#ee8023d0')
    disc(0, 0, 0.59, '#0f0b0af5')
    for (let i = 0; i < 32; i++) {
      const q = i / 31
      g.beginPath()
      for (let k = 0; k <= 180; k++) {
        const a = (k * tau) / 180
        const wave =
          sin(3 * a + t) + cos(5 * a - t * 0.7 + q * 4) + sin(9 * a + q * 7)
        const r = 0.58 + q * 0.29 + wave * (0.012 + voice * 0.024) * sin(q * PI)
        g.lineTo(r * cos(a), r * sin(a))
      }
      g.closePath()
      stroke(i === 0 ? '#fff1be' : '#f7a6578c', i === 0 ? 0.007 : 0.002)
    }
    const a = -1 + 0.24 * sin(t * 0.4)
    bloom(0.58 * cos(a), 0.58 * sin(a), 0.19, '#ffc572cf')
    ring(0.34, 0.34, 0, '#f2b46740')
    ring(0.29, 0.29, 0, '#f2b46724')
  }

  function pulse(t, voice, open) {
    g.save()
    g.scale(0.15 + open, 1)
    bloom(0, 0, 0.7, '#ac48203c')
    for (let i = -16; i <= 16; i++) {
      const q = i / 16
      g.beginPath()
      for (let k = -100; k <= 100; k++) {
        const x = k / 100
        const wave = sin(9 * x + q * 3 + t) * cos(3 * x - q + 0.4 * t)
        const y = (q + wave) * (1 - x * x) ** 4 * open * (0.32 + voice * 0.18)
        g.lineTo(x, y)
      }
      stroke(i === 0 ? '#fff8d8' : i < 0 ? '#81dce587' : '#ff875e9c', 0.003)
    }
    g.restore()
  }

  function orbit(t, voice) {
    bloom(0, 0, 1.1, '#46899ca8')
    disc(0, 0, 0.52, '#04111de3')
    ring(0.52, 0.52, 0, '#9deaf8ae')
    for (let i = 1; i < 18; i++) {
      ring(i * 0.028, 0.52, 0.33, '#8ee2fd46')
    }
    for (let i = 0; i < 4; i++) {
      const a = 0.77 + i * 0.078
      const b = 0.15 + 0.09 * i + voice * 0.06
      const phase = i * 4 + t * (0.23 + i * 0.05)
      g.save()
      g.rotate(-0.49 + i * 0.24 + 0.18 * sin(t * 0.26))
      ring(a, b, 0, '#abefff99')
      const x = a * cos(phase),
        y = b * sin(phase)
      bloom(x, y, 0.09, '#72ddff9c')
      disc(x, y, 0.016, '#edffff')
      g.restore()
    }
  }

  return {
    draw(t, mode, mx, my, reduce, level = 0, line) {
      if (!g) return
      const look = document.body.dataset.look || 'a'
      const key = [look, mode, innerWidth, innerHeight, reduce].join()
      if (stamp === key && (reduce || (t >= last && t - last < 1 / 24))) return
      if (stamp !== key || t < last) {
        start = t
        stamp = key
        const scale = min(
          devicePixelRatio,
          1720 / innerWidth,
          1080 / innerHeight,
        )
        canvas.width = Math.round(innerWidth * scale)
        canvas.height = Math.round(innerHeight * scale)
      }
      last = t
      const { width: w, height: h } = canvas
      const portrait = w / h < 1.1
      const left = mode === 'wake' || mode === 'radio'
      const r = portrait ? min(w * 0.3, h * 0.19) : min(w * 0.228, h * 0.36)
      const open =
        reduce || mode !== 'wake' || !line?.startsWith('wake2_anim_transfer')
          ? 1
          : min(1, (t - start) / 7)
      if (reduce) t = mx = my = level = 0
      g.resetTransform()
      g.clearRect(0, 0, w, h)
      g.translate(
        w * (portrait ? 0.5 : left ? 0.305 : 0.713) + mx * r * 0.05,
        h * (portrait ? 0.255 : 0.5) + my * r * 0.05,
      )
      g.scale(r, r)
      const cyan = look === 'c'
      const ink = cyan ? '#99e8ff' : '#ffb566'
      if (look === 'b') pulse(t, level, open)
      else if (cyan) orbit(t, level)
      else eclipse(t, level)
      if (look !== 'b') {
        for (let i = 1; i <= 130; i++) {
          const a = i * 2.4 + t * (0.012 + (i % 7) * 0.002)
          const d = 0.89 + ((i * 37) % 131) * 0.002
          disc(d * cos(a), d * sin(a), i % 13 ? 0.002 : 0.005, ink + '99')
        }
      }
      bloom(0, 0, 0.19 + level * 0.15, ink + '99')
      disc(0, 0, 0.017 + level * 0.035, '#fffbe7')
    },
  }
}

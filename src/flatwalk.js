import skyURL from '../assets/crossing.webp'

const { sin, cos, PI, hypot, min, max } = Math
const tau = PI * 2
const clamp = (n, lo, hi) => min(hi, max(lo, n))
const stone = '#100f16'

// The same approach as the 3D walk, projected onto a single 2D canvas.
// All the scenery except the sky lives in metres relative to the memory.
export function flatwalk(canvas, phase) {
  const g = canvas.getContext('2d')
  const sky = new Image()
  sky.src = skyURL
  let x, z, yaw, pitch
  let w, h, horizon, focal, eye, look, light, tint, last
  const stairs = phase === 2
  const height = (q) => (stairs ? clamp((16 - q / 0.69) * 0.112, 0, 1.8) : 0)

  function rect(color, ...box) {
    g.fillStyle = color
    g.fillRect(...box)
  }

  function gradient(y, end, a, b) {
    const grad = g.createLinearGradient(0, y, 0, end)
    grad.addColorStop(0, a)
    grad.addColorStop(1, b)
    return grad
  }

  function ring(x, y, r, color, width, ry = r) {
    g.beginPath()
    g.ellipse(x, y, r, ry, 0, 0, tau)
    g.lineWidth = width
    g.strokeStyle = color
    g.stroke()
  }

  function glow(x, y, r, color) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, color)
    grad.addColorStop(1, color.slice(0, 7) + '00')
    rect(grad, x - r, y - r, 2 * r, 2 * r)
  }

  function skyAndSea(t) {
    rect(gradient(0, horizon, '#10141e', light), 0, 0, w, h)
    if (sky.naturalWidth) {
      // Mirror adjacent copies so free turns have no visible sky seam.
      const span = max(w, h * 1.6)
      const scroll = ((yaw * 2) / PI + 0.289) % 2
      for (let i = -2; i <= 2; i++) {
        const mid = w / 2 + (scroll + i) * span
        if (mid + span / 2 < 0 || mid - span / 2 > w) continue
        g.save()
        g.translate(mid, horizon)
        g.scale(i % 2 ? -1 : 1, 1)
        g.drawImage(sky, -span / 2, -span / 1.5, span, span / 1.5)
        g.scale(1, -1)
        g.drawImage(sky, -span / 2, -span / 1.5, span, span / 1.5)
        g.restore()
      }
    }
    if (look !== 'a') {
      g.globalCompositeOperation = 'color'
      rect(tint, 0, 0, w, h)
      g.globalCompositeOperation = 'source-over'
    }
    rect(
      gradient(horizon, h, '#14233583', '#020b19f2'),
      0,
      horizon,
      w,
      h - horizon,
    )
    for (let i = 0; i < 420; i++) {
      const q = (i / 420) ** 2
      const u = (i * 0.61803 + 0.01 * sin(t * 0.7 + i)) % 1
      rect(
        light + (i % 7 ? '22' : '48'),
        u * w,
        horizon + (h - horizon) * q,
        2 + q * 43,
        0.5 + q,
      )
    }
  }

  function project(u, v) {
    const depth = (z - v) * cos(yaw) - (u - x) * sin(yaw)
    const scale = focal / max(0.1, depth)
    return {
      depth,
      scale,
      left: w / 2 + ((u - x) * cos(yaw) + (z - v) * sin(yaw)) * scale,
    }
  }

  function scenery(t) {
    const pillars = []
    for (let i = -9; i <= 8; i++) {
      for (const s of [-1, 1]) {
        const p = project(s * (7.9 + 0.6 * sin(i)), i * 4.3)
        if (p.depth > 0.35 && p.left > -p.scale * 2 && p.left < w + p.scale * 2)
          pillars.push({ ...p, i, s })
      }
    }
    pillars.sort((a, b) => b.depth - a.depth)
    for (const { depth, scale, left, i, s } of pillars) {
      g.save()
      g.translate(left, horizon + eye * scale)
      g.scale(scale, scale)
      g.globalAlpha = clamp(1.3 - depth / 38, 0.12, 1)
      const gap = 1.7 + 0.6 * cos(i * 4) + 0.1 * sin(t * 0.5 + i)
      const top = 10 + 3 * sin(i * 7 + s)
      rect(gradient(0, 7, '#07101b99', '#13111a00'), -0.8, 0, 1.6, 7)
      rect(stone, -0.83, -gap * 0.46, 1.66, gap * 0.46)
      if (look === 'c') g.rotate(0.25 * sin(i * 8 + s))
      if (look === 'b') {
        rect(stone, -0.79, -18, 1.58, 18)
        for (let j = 0; j < 3; j++)
          rect('#6293a6', s * (0.1 + j * 0.2), -17, 0.035, 17)
      } else {
        rect(stone, -0.8, -top, 1.6, top - gap)
        rect(light, -0.8, -gap - 0.06, 1.6, 0.06)
        rect(
          gradient(-gap, 0, light + '95', light + '00'),
          -0.7,
          -gap,
          1.4,
          gap,
        )
        for (let j = 1; j <= 6; j++)
          rect('#be875556', -0.81, -gap - 0.15 * j, 1.62, 0.039)
      }
      rect(light, -s * 0.77, -top, 0.033, top - gap)
      g.restore()
    }

    const p = project(0, -7)
    if (p.depth < 1) return
    g.save()
    g.translate(p.left, horizon + (eye - 4.1) * p.scale)
    g.scale(p.scale, p.scale)
    if (look === 'b') {
      for (let i = 0; i < 3; i++) {
        const r = 6.4 + i * 0.32
        g.beginPath()
        g.moveTo(-r, 4.1)
        g.arc(0, 0, r, PI, tau)
        g.lineTo(r, 4.1)
        g.strokeStyle = i === 1 ? light : stone
        g.lineWidth = i === 1 ? 0.065 : 0.24
        g.stroke()
      }
      g.translate(0, -1.7)
      for (let i = 0; i < 16; i++) {
        g.rotate(tau / 16)
        ring(1.75, 0, 1.67, light + 'cd', 0.033)
      }
      ring(0, 0, 3.54, stone, 0.2)
    } else if (look === 'c') {
      g.beginPath()
      g.rect(-20, -20, 40, 24.1)
      g.clip()
      g.translate(-2.2, -1)
      for (let j = 0; j < 4; j++) {
        g.save()
        g.rotate(j * 0.71 + t * 0.04)
        const r = 7 + j * 0.7
        const ry = r * (0.37 + 0.14 * cos(t * 0.11 + j))
        ring(0, 0, r, stone, 0.21, ry)
        ring(0, 0, r + 0.16, light, 0.034, ry + 0.16)
        g.restore()
      }
    }
    g.restore()
  }

  function path() {
    // Clip each paving stone to the camera's near plane before dividing
    // by depth, so strafing or turning back never flips the path.
    for (let i = stairs ? 15 : 26; i >= 0; i--) {
      const v = i * 0.69
      const rise = height(v)
      const front = project(-1.48, v + 0.66),
        back = project(1.48, v + 0.66)
      const points = [project(-1.48, v), project(1.48, v), back, front]
      g.beginPath()
      let prev = front
      for (const p of points) {
        const near = 0.15
        if (p.depth > near !== prev.depth > near) {
          const f = (near - prev.depth) / (p.depth - prev.depth)
          const u = (prev.left - w / 2) / prev.scale,
            b = (p.left - w / 2) / p.scale
          g.lineTo(
            w / 2 + ((u + (b - u) * f) * focal) / near,
            horizon + ((eye - rise) * focal) / near,
          )
        }
        if (p.depth > near) g.lineTo(p.left, horizon + (eye - rise) * p.scale)
        prev = p
      }
      g.closePath()
      g.fillStyle = i % 2 ? '#0e1723dc' : '#18222ddc'
      g.fill()
      g.strokeStyle = light + '9c'
      g.lineWidth = 1
      g.stroke()
    }
  }

  function memory(t) {
    const p = project(0, 0)
    if (p.depth < 0.25) return
    g.save()
    g.translate(p.left, horizon + (eye - height(0)) * p.scale)
    g.scale(p.scale, p.scale)
    glow(0, -1.7, 4.3, light + '90')
    if (!stairs) {
      g.save()
      g.beginPath()
      g.rect(-5, -8, 10, 8)
      g.clip()
      g.translate(0, -2.36)
      ring(0, 0, 3.53, stone, 0.17)
      ring(0, 0, 3.4, light, 0.035)
      ring(0, 0, 3.97, light, 0.021)
      g.rotate(t * 0.026)
      for (let i = 0; i < 96; i++) {
        g.rotate(tau / 96)
        rect(i % 8 ? stone : light, -0.013, -3.95, 0.026, i % 8 ? 0.12 : 0.31)
      }
      g.restore()
    }
    if (phase === 0) {
      rect(stone, -1.21, -1.05, 2.42, 0.14)
      rect(light, -1.21, -1.06, 2.42, 0.022)
      for (const s of [-1, 1]) {
        rect(stone, s * 0.99 - 0.048, -1, 0.096, 1)
        rect(stone, s * 1.53 - 0.04, -1.72, 0.08, 1.72)
        for (let j = 0; j < 4; j++)
          rect(stone, s * 1.31 - 0.25, -1.67 + j * 0.18, 0.5, 0.12)
        rect(stone, s * 1.31 - 0.3, -0.56, 0.6, 0.11)
        ring(s * 0.77, -1.2, 0.078, '#fff6ce', 0.034)
        rect('#fff6ce', s * 0.62 - 0.13, -1.35, 0.26, 0.29)
        rect(stone, s * 0.62 - 0.11, -1.345, 0.22, 0.024)
      }
    } else if (phase === 1) {
      ring(0, -1.9, 1.21, stone, 0.16, 1.87)
      g.fillStyle = gradient(-3.77, 0, '#07213a', '#78d7e2')
      g.fill()
      ring(0, -1.9, 1.14, '#dcffff', 0.036, 1.8)
      g.clip()
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * PI
        rect(
          '#dcffff71',
          -0.77 * sin(a),
          -1.9 + 1.6 * cos(a + t * 0.06),
          1.54 * sin(a),
          0.013,
        )
      }
      glow(0, -1.74, 0.52, '#d0ffff')
    } else if (stairs) {
      rect(stone, -1.62, -6.8, 3.24, 6.8)
      rect('#fff5cc', -1.36, -6.5, 2.72, 6.5)
      glow(0, -2, 4.5, '#fff0c1db')
    } else {
      rect(stone, -1.13, -2.03, 1.12, 1.46)
      for (let i = 0; i < 6; i++)
        rect('#405360', -1.08 + i * 0.17, -1.95, 0.15, 1.11)
      for (const u of [-1.12, -0.11]) rect(stone, u, -1.1, 0.09, 1.1)
      rect(stone, 0.2, -1.04, 1.3, 1.04)
      for (let i = 0; i < 3; i++)
        rect(light, 0.72, -0.87 + i * 0.3, 0.24, 0.035)
      rect(stone, 0.81, -2.3, 0.07, 1.3)
      glow(0.85, -2.4, 2.1, '#ffb449ef')
      g.beginPath()
      g.moveTo(0.12, -1.95)
      g.lineTo(0.44, -2.82)
      g.lineTo(1.26, -2.82)
      g.lineTo(1.58, -1.95)
      g.fillStyle = gradient(-2.82, -1.95, '#ffb863', '#fffad9')
      g.fill()
      g.lineWidth = 0.017
      g.strokeStyle = '#91572255'
      g.beginPath()
      for (let i = -9; i <= 9; i++) {
        g.moveTo(0.85 + i * 0.045, -2.82)
        g.lineTo(0.85 + i * 0.08, -1.95)
      }
      g.stroke()
    }
    g.restore()
  }

  return {
    draw(t, camera, reduce) {
      ;({ x, z, yaw, pitch } = camera)
      pitch = clamp(pitch, -0.36, 0.36)
      const { stride } = camera
      const distance = stairs || Math.abs(x) < 1.07 ? z : hypot(x, z)
      if (!g) return distance
      const scale = min(devicePixelRatio, 1440 / innerWidth, 900 / innerHeight)
      const width = Math.round(innerWidth * scale),
        heightPx = Math.round(innerHeight * scale)
      if (w !== width || h !== heightPx) {
        canvas.width = w = width
        canvas.height = h = heightPx
        last = undefined
      }
      const variant = document.body.dataset.look || 'a'
      if (reduce) t = 0
      const stamp = [
        x,
        z,
        yaw,
        pitch,
        variant,
        sky.naturalWidth,
        Math.floor(t * 30),
      ].join()
      if (stamp === last) return distance
      last = stamp
      look = variant
      light = look === 'b' ? '#9cf6ff' : look === 'c' ? '#ffa575' : '#ffce87'
      tint = look === 'b' ? '#167e98' : '#e73317'
      focal = h * 0.81
      horizon = Math.round(h * 0.5 + pitch * focal)
      eye =
        1.68 +
        height(z) +
        (reduce ? 0 : 0.026 * sin(stride * 4.3) + 0.011 * sin(t * 1.3))
      skyAndSea(t)
      scenery(t)
      path()
      memory(t)
      for (let i = 1; i < 160; i++) {
        const u = (i * 0.61803 + yaw * 0.36 + sin(0.24 * t + i) * 0.02) % 1
        const v = (i * 0.78652 + (look === 'c' ? -1 : 1) * 0.016 * t) % 1
        const r = i % 7 ? 1 : 2
        rect(
          light + 'a0',
          (u < 0 ? u + 1 : u) * w,
          (v < 0 ? v + 1 : v) * h,
          r,
          r,
        )
      }
      const shade = g.createRadialGradient(
        w / 2,
        h / 2,
        h * 0.22,
        w / 2,
        h / 2,
        hypot(w, h) / 2,
      )
      shade.addColorStop(0, '#00000000')
      shade.addColorStop(1, '#020613db')
      rect(shade, 0, 0, w, h)
      return distance
    },
  }
}

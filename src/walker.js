// Both renderers share the same camera. Losing WebGL must never reset a walk.
const { sin, cos } = Math
const clamp = (n, low, high) => Math.min(high, Math.max(low, n))
export function walker(phase) {
  let x = 0,
    z = 12,
    pitch = 0.065,
    yaw = 0,
    stride = 0
  return {
    look(dx, dy) {
      yaw -= dx * 0.004
      pitch = clamp(pitch - dy * 0.003, -1.15, 1.2)
    },
    move(dt, keys) {
      const down = (...list) => Number(list.some((k) => keys.has(k)))
      yaw += dt * 1.45 * (down('arrowleft') - down('arrowright'))
      const forward = down('w', 'arrowup') - down('s', 'arrowdown')
      const side = down('d') - down('a')
      const speed =
        ((down('shift') ? 5.6 : 3.1) * dt) /
        Math.max(1, Math.hypot(forward, side))
      const prevX = x,
        prevZ = z
      const extent = phase === 2 ? 1.18 : 6.8
      x = clamp(
        x + (side * cos(yaw) - forward * sin(yaw)) * speed,
        -extent,
        extent,
      )
      z = clamp(z + (-side * sin(yaw) - forward * cos(yaw)) * speed, 1.48, 18)
      stride += Math.hypot(x - prevX, z - prevZ)
      return { x, z, yaw, pitch, stride }
    },
  }
}

const TAU = Math.PI * 2;

export function drawLiquidGlassFilter(
  c: CanvasRenderingContext2D,
  lx: number,
  ly: number,
  loupeR: number,
  timeSec: number,
): void {
  c.save();
  // 1. Curved barrel-lens glass depth meniscus
  const meniscus = c.createRadialGradient(
    lx - loupeR * 0.14,
    ly - loupeR * 0.18,
    loupeR * 0.54,
    lx,
    ly,
    loupeR,
  );
  meniscus.addColorStop(0, 'rgba(255,255,255,0)');
  meniscus.addColorStop(0.76, 'rgba(160,218,255,0.05)');
  meniscus.addColorStop(0.92, 'rgba(130,210,255,0.16)');
  meniscus.addColorStop(1, 'rgba(220,244,255,0.34)');
  c.fillStyle = meniscus;
  c.beginPath();
  c.arc(lx, ly, loupeR, 0, TAU);
  c.fill();

  // 2. Organic liquid-glass refraction caustic ribbons orbiting gently inside the bevel
  const ribbons = 2;
  c.globalCompositeOperation = 'screen';
  for (let r = 0; r < ribbons; r++) {
    c.strokeStyle = r === 0 ? 'rgba(128, 224, 255, 0.24)' : 'rgba(255, 206, 148, 0.20)';
    c.lineWidth = r === 0 ? 4.5 : 2.6;
    c.beginPath();
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * TAU;
      const wave =
        Math.sin(a * (3 + r) + timeSec * (0.9 + r * 0.35)) * (loupeR * 0.028) +
        Math.cos(a * 5 - timeSec * 0.7 + r) * (loupeR * 0.014);
      const rad = loupeR * (0.91 - r * 0.032) + wave;
      const px = lx + Math.cos(a) * rad;
      const py = ly + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.stroke();
  }

  // 3. Crown/flint chromatic aberration rim split (cyan upper-left vs amber/rose lower-right)
  c.lineWidth = 2.2;
  c.strokeStyle = 'rgba(98, 222, 255, 0.42)';
  c.beginPath();
  c.arc(lx - 1.5, ly - 1.5, loupeR - 2.2, Math.PI * 0.85, Math.PI * 1.62);
  c.stroke();
  c.strokeStyle = 'rgba(255, 186, 114, 0.38)';
  c.beginPath();
  c.arc(lx + 1.5, ly + 1.5, loupeR - 2.2, -Math.PI * 0.15, Math.PI * 0.62);
  c.stroke();

  // 4. Sweeping curved wet-glass specular sheen
  const drift = Math.sin(timeSec * 0.42) * 0.12;
  c.strokeStyle = 'rgba(240, 250, 255, 0.36)';
  c.lineWidth = 3.2;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(lx, ly, loupeR * 0.86, -Math.PI * 0.78 + drift, -Math.PI * 0.40 + drift);
  c.stroke();
  c.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  c.lineWidth = 1.4;
  c.beginPath();
  c.arc(lx, ly, loupeR * 0.81, -Math.PI * 0.72 + drift, -Math.PI * 0.50 + drift);
  c.stroke();

  c.restore();
}

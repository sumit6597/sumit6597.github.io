// Project a twisted torus as strands of light, drawn once at double resolution.
const ctx = document.querySelector('canvas').getContext('2d');
ctx.translate(600, 600);
ctx.rotate(-0.45);
ctx.globalCompositeOperation = 'lighter';
const { sin, cos, PI } = Math;
for (let i = 0; i < 128; i++) {
  const v = 2 * PI * i / 128;
  ctx.beginPath();
  for (let j = 0; j <= 540; j++) {
    const u = 2 * PI * j / 540;
    const r = 335 + 147 * cos(v + 2*u) + 42 * sin(3*u);
    const x = r * cos(u);
    const y = r * sin(u) * .76 + 132 * sin(v + 2*u) + 62 * cos(3*u);
    ctx.lineTo(x, y);
    if (j % 9 === 0 && i % 4 === 0) {
      ctx.fillStyle = 'rgba(115,235,255,.53)';
      ctx.fillRect(x-1.5,y-1.5,3,3);
    }
  }
  ctx.strokeStyle = sin(v) > 0 ? 'rgba(40,239,191,.54)' : 'rgba(50,132,255,.53)';
  ctx.lineWidth = 1.45;
  ctx.stroke();
}

const canvas = document.getElementById('water');
const ctx = canvas.getContext('2d');
let w, h, points = [], mouse = { x: -1000, y: -1000 };
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
  w = window.innerWidth; h = window.innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  points = Array.from({length: Math.min(85, Math.floor(w / 14))}, (_, i) => ({
    x: (i / Math.max(1, Math.min(85, Math.floor(w / 14)) - 1)) * w,
    y: Math.random() * h, phase: Math.random() * Math.PI * 2,
    speed: .002 + Math.random() * .004, amp: 12 + Math.random() * 28
  }));
}
function draw(t) {
  ctx.clearRect(0, 0, w, h);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    points.forEach((p, i) => {
      p.phase += p.speed;
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const influence = Math.max(0, 1 - dist / 210);
      const y = p.y + Math.sin(p.phase + t * .0002) * p.amp - influence * 28;
      ctx.beginPath(); ctx.arc(p.x, y, 1.2 + influence * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(87, 201, 232, ${.10 + influence * .28})`; ctx.fill();
      if (i > 0 && i % 2 === 0) {
        const prev = points[i-1];
        ctx.beginPath(); ctx.moveTo(prev.x, prev.y + Math.sin(prev.phase) * prev.amp);
        ctx.lineTo(p.x, y); ctx.strokeStyle = 'rgba(65, 158, 202, .045)'; ctx.stroke();
      }
    });
  }
  requestAnimationFrame(draw);
}
window.addEventListener('resize', resize);
window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, {passive:true});
resize(); requestAnimationFrame(draw);

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('.goal').forEach(button => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    const small = button.querySelector('small');
    small.textContent = expanded ? small.dataset.original : small.dataset.detail;
  });
  const small = button.querySelector('small');
  small.dataset.original = small.textContent;
  small.dataset.detail = 'This is a sample goal. Replace it with a real milestone, target date or progress update.';
});
document.getElementById('year').textContent = new Date().getFullYear();

/**
 * A compact, dependency-free confetti burst — replaces the
 * canvas-confetti package with a small vanilla-JS canvas renderer.
 */
const Confetti = (() => {
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '80';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  function burst({ particleCount = 60, spread = 70, origin = { x: 0.5, y: 0.5 }, colors, startVelocity = 28 } = {}) {
    ensureCanvas();
    const palette = colors || ['#c98b96', '#d4af6a', '#d9ccf0', '#f7d9e3'];
    const originX = origin.x * canvas.width;
    const originY = origin.y * canvas.height;
    const spreadRad = (spread * Math.PI) / 180;

    for (let i = 0; i < particleCount; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * spreadRad;
      const velocity = startVelocity * (0.6 + Math.random() * 0.6);
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * velocity * 0.16,
        vy: Math.sin(angle) * velocity * 0.16,
        size: 5 + Math.random() * 5,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        life: 0,
        maxLife: 70 + Math.random() * 40,
      });
    }

    if (!rafId) tick();
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.vy += 0.18; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.life += 1;

      const fade = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(fade, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });

    particles = particles.filter((p) => p.life < p.maxLife && p.y < canvas.height + 40);

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  return { burst };
})();

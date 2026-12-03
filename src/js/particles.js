/**
 * @file particles.js
 * Subtle animated AI constellation background using HTML5 Canvas.
 * Honors prefers-reduced-motion and adapts automatically to theme changes.
 */

export function initParticles() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let rafId = 0;
  let particles = [];

  function getPalette() {
    const theme = document.documentElement.getAttribute("data-theme") || "midnight";
    if (theme === "archival") {
      return {
        nodeBlue: "rgba(22, 119, 255, 0.35)",
        nodeGold: "rgba(154, 116, 24, 0.4)",
        lineColor: "rgba(22, 119, 255, 0.1)"
      };
    }
    return {
      nodeBlue: "rgba(0, 217, 255, 0.45)",
      nodeGold: "rgba(212, 175, 55, 0.52)",
      lineColor: "rgba(0, 217, 255, 0.12)"
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 768 ? 22 : 44;
    particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: idx % 4 === 0 ? 2.2 : 1.5,
      isGold: idx % 4 === 0
    }));
  }

  function renderFrame(animate) {
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();
    const maxDist = width < 768 ? 110 : 145;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold ? palette.nodeGold : palette.nodeBlue;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = palette.lineColor;
          ctx.lineWidth = 1 - dist / maxDist;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    renderFrame(true);
    rafId = window.requestAnimationFrame(loop);
  }

  resize();

  if (reducedMotionQuery.matches) {
    renderFrame(false);
  } else {
    loop();
  }

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotionQuery.matches) renderFrame(false);
  });

  reducedMotionQuery.addEventListener("change", (e) => {
    window.cancelAnimationFrame(rafId);
    if (e.matches) {
      renderFrame(false);
    } else {
      loop();
    }
  });
}

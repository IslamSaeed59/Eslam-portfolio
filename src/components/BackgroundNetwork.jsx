import { useEffect, useRef } from 'react';

/*
 * Quiet particle field behind the page.
 * Performance notes (the old version caused the scroll jank):
 *  - the animation frame is cancelled on unmount (StrictMode used to start two loops)
 *  - it pauses while the tab is hidden
 *  - canvas is scaled for the device pixel ratio, particle count is capped
 *  - colours are read once per theme change, not every frame
 *  - it is skipped entirely for users who prefer reduced motion
 */
const BackgroundNetwork = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: true });
    const mouse = { x: null, y: null, radius: 140 };
    const colors = { dot: '', line: '' };
    let particles = [];
    let width = 0;
    let height = 0;
    let rafId = null;

    const readColors = () => {
      const dark = document.documentElement.classList.contains('dark');
      colors.dot = dark ? 'rgba(236, 231, 222, 0.22)' : 'rgba(29, 27, 24, 0.18)';
      colors.line = dark ? '223, 122, 75' : '169, 79, 38';
    };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.round((width * height) / 22000), 70);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.2 + 0.6,
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.dot;

      for (const p of particles) {
        if (p.x > width || p.x < 0) p.vx = -p.vx;
        if (p.y > height || p.y < 0) p.vy = -p.vy;

        if (mouse.x !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius && dist > 0) {
            const force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force;
            p.y -= (dy / dist) * force;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (mouse.x !== null) {
        ctx.lineWidth = 0.6;
        for (const p of particles) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22000) {
            ctx.strokeStyle = `rgba(${colors.line}, ${(1 - d2 / 22000) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (rafId === null) rafId = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(init, 150);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    readColors();
    init();
    start();

    return () => {
      stop();
      clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
};

export default BackgroundNetwork;

import { useEffect, useRef } from 'react';
import landDots from './globeDots.json';
import { LocalTimes } from './LocalTimes';
import './Globe.css';

/** One full turn takes this long. */
const ROTATION_MS = 90_000;
/** Longitude at the centre when idle — London and Seoul are both on the visible face. */
const REST_LON = 63;
/** Tilt the view north so both cities sit comfortably on the face. */
const TILT_DEG = 22;

const CITIES = [
  { name: 'London', lon: -0.13, lat: 51.51 },
  { name: 'Seoul', lon: 126.98, lat: 37.57 },
];

const RAD = Math.PI / 180;
const dots = landDots as [number, number][];

/**
 * Slowly rotating dotted globe (orthographic projection on a canvas).
 * Decorative; the live clocks next to it are the real content.
 */
export function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let size = 0;
    let raf = 0;
    let visible = true;
    let startTime = performance.now();
    let lon0 = REST_LON;

    const sinT = Math.sin(TILT_DEG * RAD);
    const cosT = Math.cos(TILT_DEG * RAD);

    const draw = (centerLon: number) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const px = Math.round(size * dpr);
      if (canvas.width !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const c = size / 2;
      const R = c * 0.96;

      // Sphere body with a soft highlight.
      const body = ctx.createRadialGradient(c - R * 0.35, c - R * 0.4, R * 0.1, c, c, R);
      body.addColorStop(0, '#3a3a3a');
      body.addColorStop(0.55, '#111');
      body.addColorStop(1, '#000');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();

      const project = (lon: number, lat: number) => {
        const l = (lon - centerLon) * RAD;
        const p = lat * RAD;
        const cosP = Math.cos(p);
        const depth = sinT * Math.sin(p) + cosT * cosP * Math.cos(l);
        return {
          x: c + R * cosP * Math.sin(l),
          y: c - R * (cosT * Math.sin(p) - sinT * cosP * Math.cos(l)),
          depth,
        };
      };

      const r = Math.max(0.6, R * 0.0105);
      for (const [lon, lat] of dots) {
        const pt = project(lon, lat);
        if (pt.depth <= 0) continue;
        ctx.globalAlpha = 0.25 + 0.75 * pt.depth;
        ctx.fillStyle = '#e9e6de';
        ctx.fillRect(pt.x - r, pt.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;

      for (const city of CITIES) {
        const pt = project(city.lon, city.lat);
        if (pt.depth <= 0.05) continue;
        ctx.globalAlpha = Math.min(1, pt.depth * 2);
        ctx.fillStyle = '#e3241b';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(2, R * 0.035), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = 0;
      // Earth turns west → east, so the centre longitude decreases over time.
      const lon = lon0 - ((now - startTime) / ROTATION_MS) * 360;
      draw(lon);
      if (visible && !reduceMq.matches && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const resume = () => {
      if (raf || reduceMq.matches || !visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
    };

    const pause = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
      // Continue from the same angle next time.
      lon0 = lon0 - ((performance.now() - startTime) / ROTATION_MS) * 360;
      startTime = performance.now();
    };

    const ro = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      // Paint immediately so the globe never appears empty, then animate.
      draw(reduceMq.matches ? REST_LON : lon0 - ((performance.now() - startTime) / ROTATION_MS) * 360);
      if (!reduceMq.matches) resume();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) resume();
      else pause();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? pause() : resume());
    document.addEventListener('visibilitychange', onVisibility);

    const onReduce = () => {
      if (reduceMq.matches) {
        pause();
        lon0 = REST_LON;
        draw(REST_LON);
      } else resume();
    };
    reduceMq.addEventListener('change', onReduce);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduceMq.removeEventListener('change', onReduce);
    };
  }, []);

  return (
    <div className="globe">
      <canvas ref={canvasRef} className="globe__canvas" aria-hidden="true" />
      <LocalTimes />
    </div>
  );
}

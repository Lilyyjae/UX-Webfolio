import { useEffect, useRef, useState } from 'react';
import { site } from '../config/site';
import './TrailRecap.css';

const FPS = 9; // playback speed of the route replay (frames are 0.2s of flyover apart)
const END_HOLD_MS = 1400; // pause on the finished route before replaying

/**
 * Hike recap card: an AllTrails flyover replayed from a frame sprite.
 * It plays on its own; hover (mouse), drag (touch) or arrow keys scrub along
 * the route. Under reduced motion it rests on the finished route.
 */
export function TrailRecap() {
  const { sprite, frames, columns, frameWidth, frameHeight, source, stats } = site.trailRecap;
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(frames - 1);
  const [progress, setProgress] = useState(1);
  const [touched, setTouched] = useState(false);
  const [fine, setFine] = useState(true);
  // Set by event handlers; the effect below reads them.
  const scrubbing = useRef(false);
  const drawRef = useRef<(f: number) => void>(() => {});

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFine(fineMq.matches);

    const img = new Image();
    img.decoding = 'async';
    img.src = sprite;
    let loaded = false;
    let w = 0;
    let h = 0;

    const draw = (f: number) => {
      const i = Math.max(0, Math.min(frames - 1, Math.round(f)));
      frameRef.current = i;
      setProgress(i / (frames - 1));
      if (!loaded || !w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      // object-fit: cover for one sprite cell
      const scale = Math.max((w * dpr) / frameWidth, (h * dpr) / frameHeight);
      const sw = (w * dpr) / scale;
      const sh = (h * dpr) / scale;
      const sx = (i % columns) * frameWidth + (frameWidth - sw) / 2;
      const sy = Math.floor(i / columns) * frameHeight + (frameHeight - sh) * 0.45;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    };
    drawRef.current = draw;

    // Autoplay loop
    let raf = 0;
    let last = 0;
    let holdUntil = 0;
    let onScreen = true;
    let pos = reduceMq.matches ? frames - 1 : 0;

    const tick = (now: number) => {
      raf = 0;
      if (!last) last = now;
      const dt = now - last;
      last = now;
      if (!scrubbing.current) {
        if (holdUntil) {
          if (now >= holdUntil) {
            holdUntil = 0;
            pos = 0;
          }
        } else {
          pos += (dt / 1000) * FPS;
          if (pos >= frames - 1) {
            pos = frames - 1;
            holdUntil = now + END_HOLD_MS;
          }
        }
        draw(pos);
      } else {
        pos = frameRef.current;
      }
      schedule();
    };
    const schedule = () => {
      if (raf || reduceMq.matches || !onScreen || document.hidden) return;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    img.onload = () => {
      loaded = true;
      draw(pos);
      schedule();
    };

    const ro = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width;
      h = entry.contentRect.height;
      draw(frameRef.current);
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) schedule();
      else stop();
    });
    io.observe(wrap);

    const onVis = () => (document.hidden ? stop() : schedule());
    document.addEventListener('visibilitychange', onVis);
    const onReduce = () => {
      if (reduceMq.matches) {
        stop();
        draw(frames - 1);
      } else schedule();
    };
    reduceMq.addEventListener('change', onReduce);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      reduceMq.removeEventListener('change', onReduce);
    };
  }, [sprite, frames, columns, frameWidth, frameHeight]);

  const scrubTo = (clientX: number) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    drawRef.current(t * (frames - 1));
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' || scrubbing.current) {
      scrubbing.current = true;
      setTouched(true);
      scrubTo(e.clientX);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') {
      scrubbing.current = true;
      setTouched(true);
      scrubTo(e.clientX);
    }
  };

  const release = () => {
    scrubbing.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1;
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = frameRef.current + step;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = frameRef.current - step;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = frames - 1;
    if (next === null) return;
    e.preventDefault();
    scrubbing.current = true;
    setTouched(true);
    drawRef.current(next);
  };

  const pct = Math.round(progress * 100);
  const summary = stats.map((s) => s.spoken).join(', ');

  return (
    <section className="trail" aria-label={`Recent hike on ${source}: ${summary}`}>
      <div
        ref={wrapRef}
        className="trail__map"
        role="slider"
        tabIndex={0}
        aria-label="Replay the hike route"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={`Route ${pct}% complete`}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        onKeyDown={onKeyDown}
        onBlur={release}
      >
        <canvas ref={canvasRef} className="trail__canvas" aria-hidden="true" />
        <div className="trail__track" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <div className="trail__top" aria-hidden="true">
        <span className="trail__label">Recent hike</span>
        <span className={'trail__hint' + (touched ? ' is-hidden' : '')}>{fine ? 'Hover to replay' : 'Drag to replay'}</span>
      </div>

      <dl className="trail__stats">
        {stats.map((s) => (
          <div key={s.label} className="trail__stat">
            <dt>{s.label}</dt>
            <dd>
              {s.value}
              {s.unit && <span className="trail__unit">{s.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { useRef, useEffect } from 'react';
import InstallScene from './InstallScene.jsx';

const ZERO = { rx: 0, ry: 0, rz: 0, tz: 0, mx: 50, my: 50, px: 0, py: 0 };

export default function HeroVisual() {
  const scene = useRef(null);
  const target = useRef({ ...ZERO });
  const current = useRef({ ...ZERO });
  const raf = useRef(null);

  useEffect(() => {
    const tick = () => {
      const t = target.current;
      const c = current.current;
      const ease = 0.13;
      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.rz += (t.rz - c.rz) * ease;
      c.tz += (t.tz - c.tz) * ease;
      c.mx += (t.mx - c.mx) * ease;
      c.my += (t.my - c.my) * ease;
      c.px += (t.px - c.px) * ease;
      c.py += (t.py - c.py) * ease;
      const el = scene.current;
      if (el) {
        el.style.setProperty('--rx', `${c.rx.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${c.ry.toFixed(2)}deg`);
        el.style.setProperty('--rz', `${c.rz.toFixed(2)}deg`);
        el.style.setProperty('--tz', `${c.tz.toFixed(2)}px`);
        el.style.setProperty('--mx', `${c.mx.toFixed(1)}%`);
        el.style.setProperty('--my', `${c.my.toFixed(1)}%`);
        el.style.setProperty('--px', c.px.toFixed(3));
        el.style.setProperty('--py', c.py.toFixed(3));
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const tilt = (e) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    target.current.ry = nx * 24;
    target.current.rx = -ny * 18;
    target.current.rz = nx * ny * 14;
    target.current.tz = (0.5 - Math.hypot(nx, ny)) * 26;
    target.current.mx = (nx + 0.5) * 100;
    target.current.my = (ny + 0.5) * 100;
    target.current.px = nx;
    target.current.py = ny;
  };

  const reset = () => {
    target.current = { ...ZERO };
  };

  return (
    <div className="visual" aria-hidden="true" onPointerMove={tilt} onPointerLeave={reset}>
      <svg className="sun-static" viewBox="0 0 480 340" aria-hidden="true">
        <defs>
          <radialGradient id="sunGlowStatic">
            <stop offset="0" stopColor="#fffaea" stopOpacity="0.95" />
            <stop offset="22%" stopColor="#ffe6ae" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#ffc45e" stopOpacity="0.3" />
            <stop offset="78%" stopColor="#ff9c2a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ff9c2a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="sun" cx="88" cy="76" r="64" fill="url(#sunGlowStatic)" />
        <circle className="sun-core" cx="88" cy="76" r="13" fill="#fff7e0" />
      </svg>
      <div className="scene3d" ref={scene}>
        <div className="halo" style={{ transform: 'translateZ(-150px)' }} />
        <div className="halo halo-2" style={{ transform: 'translateZ(-150px)' }} />
        <div
          className="ring"
          style={{ transform: 'translate3d(calc(var(--px,0)*-22px), calc(var(--py,0)*-22px), -70px)' }}
        />

        <div className="scene-sway">
          <div className="scene-float">
            <InstallScene />
          </div>
        </div>

        <div
          className="chip chip-a"
          style={{ transform: 'translate3d(calc(var(--px,0)*34px), calc(var(--py,0)*34px), 90px)' }}
        >
          <span className="chip-dot" />
          <div>
            <b>۲۴۸ کیلووات</b>
            <small>توان لحظه‌ای</small>
          </div>
        </div>

        <div
          className="chip chip-b"
          style={{ transform: 'translate3d(calc(var(--px,0)*34px), calc(var(--py,0)*34px), 90px)' }}
        >
          <span className="chip-dot chip-dot-gold" />
          <div>
            <b>۴ آرایه</b>
            <small>نصب‌شده امروز</small>
          </div>
        </div>
      </div>
    </div>
  );
}

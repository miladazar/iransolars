const W = 120;
const D = 80;

// تصویر ایزومتریک: world (x,y) → screen
const S = (x, y) => [232 + (x - y) * 0.62, 112 + (x + y) * 0.34];

const at = (x, y) => {
  const [sx, sy] = S(x, y);
  return `matrix(0.62 0.34 -0.62 0.34 ${sx.toFixed(1)} ${sy.toFixed(1)})`;
};

const quad = (x, y, w, d) =>
  [S(x, y), S(x + w, y), S(x + w, y + d), S(x, y + d)]
    .map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`)
    .join(' ');

const PANELS = [];
for (let row = 0; row < 2; row++) {
  for (let col = 0; col < 3; col++) {
    PANELS.push({
      i: row * 3 + col,
      x: 10 + col * 140,
      y: 10 + row * 100,
    });
  }
}

const RAILS = [10, 110];

export default function InstallScene() {
  return (
    <svg
      className="install"
      viewBox="0 0 480 340"
      role="img"
      aria-label="انیمیشن نصب آرایه پنل خورشیدی روی سازه"
    >
      <defs>
        <linearGradient id="alu" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6fbff" />
          <stop offset="38%" stopColor="#adc4d8" />
          <stop offset="70%" stopColor="#e8f2fb" />
          <stop offset="100%" stopColor="#7990a6" />
        </linearGradient>

        <linearGradient id="glass" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#2a6c9d" />
          <stop offset="38%" stopColor="#0d3355" />
          <stop offset="100%" stopColor="#041824" />
        </linearGradient>

        <linearGradient id="railG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef6fc" />
          <stop offset="36%" stopColor="#a8bfd3" />
          <stop offset="72%" stopColor="#7b93a9" />
          <stop offset="100%" stopColor="#496073" />
        </linearGradient>

        <linearGradient id="sheenG" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="36%" stopColor="#e2fdff" stopOpacity="0.55" />
          <stop offset="52%" stopColor="#a8f7ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#fffaea" stopOpacity="0.95" />
          <stop offset="22%" stopColor="#ffe6ae" stopOpacity="0.72" />
          <stop offset="52%" stopColor="#ffc45e" stopOpacity="0.3" />
          <stop offset="78%" stopColor="#ff9c2a" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ff9c2a" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="groundG">
          <stop offset="0" stopColor="#1a557a" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#0c3049" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#04101c" stopOpacity="0" />
        </radialGradient>

        <pattern id="cells" width="20" height="13.3" patternUnits="userSpaceOnUse">
          <rect width="20" height="13.3" fill="#08213c" />
          <rect x="0.8" y="0.8" width="18.4" height="11.7" fill="#103c62" />
          <path d="M0 0.6h20M0.6 0v13.3" stroke="#9ccfeb" strokeOpacity="0.45" strokeWidth="0.9" />
        </pattern>

        <filter id="pshadow" x="-60%" y="-60%" width="240%" height="240%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>



      {/* زمین و شبکه ایزومتریک */}
      <ellipse className="ground" cx="248" cy="206" rx="236" ry="112" fill="url(#groundG)" />

      <g className="floor-grid" stroke="#7fc8f0" strokeOpacity="0.16" strokeWidth="1">
        {[-40, 20, 80, 140, 200, 260].map((y) => {
          const a = S(-70, y);
          const b = S(460, y);
          return <line key={`x${y}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
        })}
        {[-40, 20, 80, 140, 200, 260, 320].map((x) => {
          const a = S(x, -50);
          const b = S(x, 260);
          return <line key={`y${x}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
        })}
      </g>

      {/* سایه پنل‌ها روی زمین */}
      {PANELS.map((p) => (
        <polygon
          key={`sh${p.i}`}
          className="pshadow"
          points={quad(p.x + 16, p.y + 16, W, D)}
          fill="#02090f"
          opacity="0.45"
          filter="url(#pshadow)"
        />
      ))}

      {/* موج فرود */}
      {PANELS.map((p) => (
        <polygon
          key={`im${p.i}`}
          className="impact"
          points={quad(p.x, p.y, W, D)}
          fill="#3ef0c0"
          opacity="0.3"
          style={{ '--i': p.i }}
        />
      ))}

      {/* ریل و پایه */}
      {RAILS.map((rowY, r) => {
        const y = rowY + D + 4;
        return (
          <g key={`rail${r}`}>
            <polygon className="rail" points={quad(-6, y, 432, 13)} fill="url(#railG)" />
            <polygon points={quad(-6, y + 13, 432, 5)} fill="#3e5468" opacity="0.85" />
            {[16, 210, 404].map((lx) => {
              const [sx, sy] = S(lx, y + 18);
              return (
                <g key={`leg${r}${lx}`}>
                  <rect x={sx - 5} y={sy} width="10" height="30" rx="2" fill="url(#railG)" opacity="0.9" />
                  <ellipse cx={sx} cy={sy + 30} rx="12" ry="4" fill="#02090f" opacity="0.55" filter="url(#pshadow)" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* کابل و جریان انرژی روی ریل جلو */}
      <g transform={at(-6, 196)}>
        <line
          className="cable"
          x1="0"
          y1="0"
          x2="432"
          y2="0"
          stroke="#3ef0c0"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        {[0, 1, 2, 3].map((k) => (
          <circle
            key={`sp${k}`}
            className="spark"
            cx="6"
            cy="0"
            r="2.6"
            fill="#3ef0c0"
            style={{ '--d': k * 0.9 }}
          />
        ))}
      </g>

      {/* پنل‌ها */}
      {PANELS.map((p) => (
        <g key={p.i} className="unit" style={{ '--i': p.i }}>
          <g transform="translate(3.5,6)">
            <g transform={at(p.x, p.y)}>
              <rect width={W} height={D} rx="4" fill="#07141f" />
            </g>
          </g>

          <g transform={at(p.x, p.y)}>
            <rect width={W} height={D} rx="4" fill="url(#glass)" />
            <rect width={W} height={D} rx="4" fill="url(#cells)" />
            <rect className="shine" x="-80" y="0" width="70" height={D} fill="url(#sheenG)" />
            <rect width={W} height={D} rx="4" fill="none" stroke="url(#alu)" strokeWidth="4" />
            <path
              d={`M7 ${D - 2.6} H${W - 7}`}
              stroke="#d8f4ff"
              strokeOpacity="0.35"
              strokeWidth="1.6"
            />
          </g>

          <g transform={at(p.x, p.y)}>
            <g className="clamp" style={{ '--i': p.i }}>
              <rect x="7" y={D - 7} width="13" height="9" rx="2" fill="url(#alu)" />
              <rect x={W - 20} y={D - 7} width="13" height="9" rx="2" fill="url(#alu)" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function SolarScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />

      <div className="rays" />

      <div className="pv-photo">
        <div className="pv-photo-img" />
        <div className="pv-photo-glow" />
      </div>

      <div className="motes">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            style={{
              '--x': `${(i * 6.3 + 4) % 100}%`,
              '--delay': `${(i * 0.85).toFixed(2)}s`,
              '--size': `${2 + (i % 4)}px`,
              '--dur': `${9 + (i % 5) * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="scene-vignette" />
    </div>
  );
}

const READINGS = [
  0.3, 0.5, 0.6, 0.4, 0.7, 0.5, 0.3, 0.2,
  0.4, 0.6, 0.8, 0.7, 0.5, 0.4, 0.3, 0.2,
  0.2, 0.4, 0.7, 0.9, 0.8, 0.6, 0.4, 0.3,
  0.2, 0.3, 0.5, 0.7, 0.6, 0.5, 0.3, 0.2,
];

export default function HeroPreview() {
  return (
    <div className="surface-card w-full max-w-[520px] p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-display text-base font-medium">AgroGuard</span>
        <span className="font-mono text-xs text-text-tertiary">Field 04</span>
      </div>

      <div className="mt-5 rounded-lg border border-line-soft bg-surface-2 p-3">
        <div className="grid grid-cols-8 gap-1.5">
          {READINGS.map((value, i) => (
            <span
              key={i}
              className={`aspect-square rounded-[3px] ${i === 20 ? "bg-accent" : "bg-text-primary"}`}
              style={{ opacity: i === 20 ? 1 : 0.08 + value * 0.2 }}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line-soft pt-4">
        <div>
          <p className="font-mono text-xs text-text-tertiary">Soil moisture</p>
          <p className="mt-1 font-mono text-2xl tabular-nums">32%</p>
        </div>
        <div>
          <p className="font-mono text-xs text-text-tertiary">Field health</p>
          <p className="mt-1 font-mono text-2xl tabular-nums">0.74</p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-text-secondary">
        Satellite and sensor data, turned into a field decision.
      </p>
    </div>
  );
}

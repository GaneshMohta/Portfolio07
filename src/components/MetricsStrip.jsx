import { useEffect, useRef, useState } from "react";

function Counter({ value, suffix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            setN(Math.round(value * progress));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref} style={{ color: "var(--amber)" }}>
      {n}
      {suffix}
    </span>
  );
}

export default function MetricsStrip({ metrics }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {metrics.map((m, i) => (
        <div
          key={i}
          className="rounded-lg p-4 font-mono"
          style={{ background: "var(--panel)", border: "1px solid var(--hairline)" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[10px] px-1.5 py-0.5 rounded"
              style={{
                background: m.tag === "METRIC" ? "var(--amber-dim)" : "var(--teal-dim)",
                color: m.tag === "METRIC" ? "var(--amber)" : "var(--teal)",
              }}
            >
              {m.tag}
            </span>
          </div>
          <div className="text-xl font-medium">
            {typeof m.value === "number" ? (
              <Counter value={m.value} suffix={m.suffix || ""} />
            ) : (
              <span style={{ color: "var(--amber)" }}>{m.value}</span>
            )}
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}

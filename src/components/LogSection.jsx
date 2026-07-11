const tagStyles = {
  INFO: { background: "var(--blue-dim)", color: "var(--blue)" },
  EVENT: { background: "var(--teal-dim)", color: "var(--teal)" },
  METRIC: { background: "var(--amber-dim)", color: "var(--amber)" },
  WARN: { background: "var(--coral-dim)", color: "var(--coral)" },
};

export default function LogSection({ id, time, tag = "INFO", title, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-10">
      <div className="flex items-baseline gap-3 mb-4 font-mono text-xs">
        <span style={{ color: "var(--text-dim)" }}>{time}</span>
        <span className="px-2 py-0.5 rounded" style={tagStyles[tag]}>
          {tag}
        </span>
        <span style={{ color: "var(--text-secondary)" }}>section={id}</span>
      </div>
      <h2 className="font-mono text-lg mb-5" style={{ color: "var(--text-primary)" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

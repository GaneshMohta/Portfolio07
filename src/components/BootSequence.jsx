import { useEffect, useState } from "react";
import { profile } from "../data";

const LINES = [
  { t: "0.004s", tag: "INFO", tagColor: "blue", text: "session started" },
  { t: "0.061s", tag: "INFO", tagColor: "blue", text: `mounting profile — ${profile.name}` },
  { t: "0.118s", tag: "EVENT", tagColor: "teal", text: `role=${profile.role}` },
  { t: "0.203s", tag: "METRIC", tagColor: "amber", text: "system.ready = true" },
];

const tagStyles = {
  blue: { background: "var(--blue-dim)", color: "var(--blue)" },
  teal: { background: "var(--teal-dim)", color: "var(--teal)" },
  amber: { background: "var(--amber-dim)", color: "var(--amber)" },
};

export default function BootSequence({ onDone }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= LINES.length) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((s) => s + 1), 280);
    return () => clearTimeout(t);
  }, [shown, onDone]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-xl font-mono text-sm">
        {LINES.slice(0, shown).map((line, i) => (
          <div key={i} className="rise flex items-baseline gap-3 py-1">
            <span style={{ color: "var(--text-dim)" }}>{line.t}</span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={tagStyles[line.tagColor]}
            >
              {line.tag}
            </span>
            <span style={{ color: "var(--text-secondary)" }}>{line.text}</span>
          </div>
        ))}
        {shown >= LINES.length && (
          <div className="rise pt-2" style={{ color: "var(--text-primary)" }}>
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}

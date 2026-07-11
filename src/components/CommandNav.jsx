import { Briefcase, FolderGit2, Code2, FileText, BarChart3, Download, Mail, Terminal } from "lucide-react";

const ITEMS = [
  { id: "experience", label: "experience", Icon: Briefcase },
  { id: "projects", label: "projects", Icon: FolderGit2 },
  { id: "skills", label: "skills", Icon: Code2 },
  { id: "research", label: "research", Icon: FileText },
  { id: "leetcode", label: "leetcode", Icon: BarChart3 },
  { id: "shell", label: "try it", Icon: Terminal },
  { id: "resume", label: "resume", Icon: Download },
  { id: "contact", label: "contact", Icon: Mail },
];

export default function CommandNav({ active }) {
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="sticky top-0 z-20 backdrop-blur"
      style={{ background: "rgba(11,14,20,0.85)", borderBottom: "1px solid var(--hairline)" }}
    >
      <div className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-3 overflow-x-auto font-mono text-sm">
        <span style={{ color: "var(--amber)" }} className="shrink-0">
          ganesh@portfolio<span style={{ color: "var(--text-dim)" }}>:~$</span>
        </span>
        <div className="flex gap-2 shrink-0">
          {ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded transition-colors"
              style={{
                border: `1px solid ${active === id ? "var(--amber)" : "var(--hairline-strong)"}`,
                color: active === id ? "var(--amber)" : "var(--text-secondary)",
                background: active === id ? "var(--amber-dim)" : "transparent",
              }}
            >
              <Icon size={14} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

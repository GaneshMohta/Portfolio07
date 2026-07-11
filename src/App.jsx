import { useEffect, useState } from "react";
import { Link, Mail, ExternalLink } from "lucide-react";
import BootSequence from "./components/BootSequence";
import CommandNav from "./components/CommandNav";
import LogSection from "./components/LogSection";
import MetricsStrip from "./components/MetricsStrip";
import Shell from "./components/Shell";
import {
  profile,
  metrics,
  experience,
  projects,
  skills,
  research,
  education,
  leetcode,
  achievements,
} from "./data";

const SECTION_IDS = ["experience", "projects", "skills", "research", "leetcode", "shell", "resume", "contact"];

function Chip({ children, color = "text-secondary" }) {
  return (
    <span
      className="font-mono text-xs px-2 py-1 rounded"
      style={{ background: "var(--panel-2)", color: `var(--${color})`, border: "1px solid var(--hairline)" }}
    >
      {children}
    </span>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState("experience");

  useEffect(() => {
    if (!booted) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [booted]);

  if (!booted) return <BootSequence onDone={() => setBooted(true)} />;

  return (
    <div className="min-h-screen">
      <CommandNav active={active} />

      <main className="max-w-3xl mx-auto px-6">
        <div className="py-10 rise">
          <h1 className="font-mono text-2xl mb-1" style={{ color: "var(--text-primary)" }}>
            {profile.name}
          </h1>
          <p className="font-mono text-sm mb-4" style={{ color: "var(--amber)" }}>
            {profile.role}
          </p>
          <p className="text-sm leading-relaxed max-w-xl" style={{ color: "var(--text-secondary)" }}>
            {profile.summary}
          </p>
        </div>

        <div className="pb-6">
          <div className="font-mono text-xs mb-3" style={{ color: "var(--text-dim)" }}>
            $ tail -f impact.log
          </div>
          <MetricsStrip metrics={metrics} />
        </div>

        <LogSection id="experience" time="09:14:02" tag="INFO" title="cat experience.log">
          {experience.map((job, i) => (
            <div key={i} className="mb-6 last:mb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <div>
                  <span className="font-mono text-sm" style={{ color: "var(--text-primary)" }}>
                    {job.company}
                  </span>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {" "}
                    — {job.role}
                  </span>
                </div>
                <span className="font-mono text-xs" style={{ color: "var(--text-dim)" }}>
                  {job.period}
                </span>
              </div>
              <div className="text-xs mb-3" style={{ color: "var(--text-dim)" }}>
                {job.location} · {job.stack}
              </div>
              <ul className="space-y-2">
                {job.bullets.map((b, j) => (
                  <li key={j} className="text-sm flex gap-2" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--amber)" }}>{">"}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </LogSection>

        <LogSection id="projects" time="09:14:07" tag="EVENT" title="ls projects/">
          <div className="space-y-6">
            {projects.map((p, i) => (
              <div
                key={i}
                className="rounded-lg p-4"
                style={{ background: "var(--panel)", border: "1px solid var(--hairline)" }}
              >
                <div className="font-mono text-sm mb-1" style={{ color: "var(--text-primary)" }}>
                  {p.name}
                  {p.tagline && (
                    <span className="text-xs" style={{ color: "var(--text-dim)" }}>
                      {" "}
                      — {p.tagline}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.stack.map((s, j) => (
                    <Chip key={j} color="teal">
                      {s}
                    </Chip>
                  ))}
                </div>
                <ul className="space-y-1.5">
                  {p.bullets.map((b, j) => (
                    <li key={j} className="text-sm flex gap-2" style={{ color: "var(--text-secondary)" }}>
                      <span style={{ color: "var(--teal)" }}>{">"}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </LogSection>

        <LogSection id="skills" time="09:14:11" tag="INFO" title="cat skills.json">
          <div className="space-y-4">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <div className="font-mono text-xs mb-2" style={{ color: "var(--text-dim)" }}>
                  {category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s, i) => (
                    <Chip key={i}>{s}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </LogSection>

        <LogSection id="research" time="09:14:15" tag="EVENT" title="cat research.log">
          <div
            className="rounded-lg p-4"
            style={{ background: "var(--panel)", border: "1px solid var(--hairline)" }}
          >
            <Chip color="teal">{research.venue}</Chip>
            <div className="font-mono text-sm mt-2 mb-2" style={{ color: "var(--text-primary)" }}>
              {research.title}
            </div>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {research.description}
            </p>
          </div>

          <div className="font-mono text-xs mt-6 mb-2" style={{ color: "var(--text-dim)" }}>
            education
          </div>
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
            <span style={{ color: "var(--text-primary)" }}>{education.school}</span> — {education.degree}
            <br />
            {education.location} · {education.period} · GPA {education.gpa}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {education.coursework.map((c, i) => (
              <Chip key={i}>{c}</Chip>
            ))}
          </div>

          <div className="font-mono text-xs mt-6 mb-2" style={{ color: "var(--text-dim)" }}>
            achievements
          </div>
          <ul className="space-y-1.5">
            {achievements.map((a, i) => (
              <li key={i} className="text-sm flex gap-2" style={{ color: "var(--text-secondary)" }}>
                <span style={{ color: "var(--amber)" }}>{">"}</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </LogSection>

        <LogSection id="leetcode" time="09:14:19" tag="METRIC" title="tail leetcode.stats">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: "max rating", value: leetcode.maxRating },
              { label: "solved", value: leetcode.solved },
              { label: "best rank", value: `#${leetcode.highestRank}` },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-lg p-4 font-mono text-center"
                style={{ background: "var(--panel)", border: "1px solid var(--hairline)" }}
              >
                <div className="text-lg" style={{ color: "var(--amber)" }}>
                  {stat.value}
                </div>
                <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs" style={{ color: "var(--text-dim)" }}>
            Best rank achieved in {leetcode.contest}.
          </p>
        </LogSection>

        <LogSection id="shell" time="09:14:21" tag="EVENT" title="try it yourself">
          <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
            A small real shell — try <span className="font-mono" style={{ color: "var(--amber)" }}>kubectl get pods</span>,{" "}
            <span className="font-mono" style={{ color: "var(--amber)" }}>docker ps</span>, or{" "}
            <span className="font-mono" style={{ color: "var(--amber)" }}>ls</span> / <span className="font-mono" style={{ color: "var(--amber)" }}>cat</span> your way around.
          </p>
          <Shell />
        </LogSection>

        <LogSection id="resume" time="09:14:23" tag="INFO" title="download resume.pdf">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 font-mono text-sm px-4 py-2 rounded transition-colors"
            style={{ background: "var(--amber-dim)", color: "var(--amber)", border: "1px solid var(--amber)" }}
          >
            <ExternalLink size={14} aria-hidden="true" />
            resume.pdf
          </a>
          <p className="text-xs mt-3" style={{ color: "var(--text-dim)" }}>
            Replace public/resume.pdf with your latest resume file.
          </p>
        </LogSection>

        <LogSection id="contact" time="09:14:27" tag="EVENT" title="whoami --contact">
          <div className="flex flex-col gap-3 font-mono text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              <Mail size={16} aria-hidden="true" style={{ color: "var(--amber)" }} />
              {profile.email}
            </a>
            <a
              href={`https://${profile.github}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              <Link size={16} aria-hidden="true" style={{ color: "var(--amber)" }} />
              {profile.github}
            </a>
            <a
              href={`https://${profile.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              <Link size={16} aria-hidden="true" style={{ color: "var(--amber)" }} />
              {profile.linkedin}
            </a>
          </div>
        </LogSection>

        <footer className="py-10 text-center font-mono text-xs" style={{ color: "var(--text-dim)" }}>
          $ end of stream — <span style={{ color: "var(--amber)" }}>thanks for reading</span>
        </footer>
      </main>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { profile, experience, projects, skills, research } from "../data";

const PROMPT = "guest@ganesh-portfolio";

const FILES = {
  "experience.log": () =>
    experience
      .map(
        (j) =>
          `${j.company} — ${j.role} (${j.period})\n` + j.bullets.map((b) => `  > ${b}`).join("\n")
      )
      .join("\n\n"),
  "skills.json": () => JSON.stringify(skills, null, 2),
  "research.log": () => `[${research.venue}] ${research.title}\n\n${research.description}`,
  "contact.txt": () =>
    `email     ${profile.email}\ngithub    ${profile.github}\nlinkedin  ${profile.linkedin}`,
};

const PROJECT_FILES = Object.fromEntries(
  projects.map((p) => [
    `${p.name.toLowerCase().replace(/\s+/g, "-")}.md`,
    `# ${p.name}${p.tagline ? `\n${p.tagline}` : ""}\n\nstack: ${p.stack.join(", ")}\n\n` +
      p.bullets.map((b) => `- ${b}`).join("\n"),
  ])
);

const TOP_LEVEL = ["experience.log", "projects/", "skills.json", "research.log", "resume.pdf", "contact.txt"];
const PROJECT_DIR = Object.keys(PROJECT_FILES);

function podLine(name, age) {
  return `${name.padEnd(30)}1/1     Running   0          ${age}`;
}

function containerLine(id, image, name) {
  return `${id}   ${image.padEnd(20)}"./app"       Up 6 months    -         ${name}`;
}

const HELP_TEXT = `available commands:
  help                 show this list
  whoami               who am I, briefly
  ls [dir]             list files (try: ls, ls projects)
  cat <file>           print a file's contents
  kubectl get pods     show projects/experience as running pods
  docker ps            show my stack as running containers
  neofetch             system info, dev-style
  sudo hire-me         you know what to do
  history              show command history
  clear                clear the screen
  echo <>              prints what you wants`;

const NEOFETCH = () => `
        .--.        ${profile.name}
       |o_o |       -------------------
       |:_/ |       OS: LinuxEngineer (New Grad)
      //   \\ \\      Shell: bash 5.x
     (|     | )     Languages: Java, Go, Python, JavaScript
    /'\\_   _/\`\\     Infra: Docker, Kubernetes, GitHub Actions
    \\___)=(___/     Uptime: since 2022 (still compiling)
`;

function runCommand(raw, history) {
  const trimmed = raw.trim();
  if (trimmed === "") return { output: "" };
  const [cmd, ...args] = trimmed.split(/\s+/);

  switch (cmd) {
    case "help":
      return { output: HELP_TEXT };
    case "whoami":
      return { output: `${profile.name} — ${profile.role}` };
    case "clear":
      return { clear: true };
    case "history":
      return { output: history.map((h, i) => `${i + 1}  ${h}`).join("\n") || "(empty)" };
    case "neofetch":
      return { output: NEOFETCH() };
    case "ls": {
      const target = args[0];
      if (!target) return { output: TOP_LEVEL.join("  ") };
      if (target.replace(/\/$/, "") === "projects") return { output: PROJECT_DIR.join("  ") };
      return { output: `ls: cannot access '${target}': No such file or directory`, error: true };
    }
    case "cat": {
      const file = args[0];
      if (!file) return { output: "usage: cat <file>", error: true };
      if (file in FILES) return { output: FILES[file]() };
      if (file in PROJECT_FILES) return { output: PROJECT_FILES[file] };
      if (file === "resume.pdf") return { output: "binary file — use the resume section or run: open resume.pdf" };
      return { output: `cat: ${file}: No such file or directory`, error: true };
    }
    case "open": {
      if (args[0] === "resume.pdf") {
        window.open("/resume.pdf", "_blank");
        return { output: "opening resume.pdf in a new tab..." };
      }
      return { output: `open: cannot open '${args.join(" ")}'`, error: true };
    }
    case "kubectl": {
      if (args.join(" ") === "get pods") {
        const lines = [
          "NAME".padEnd(30) + "READY   STATUS    RESTARTS   AGE",
          podLine("nference-intern", "6mo"),
          ...projects.map((p) => podLine(p.name.toLowerCase().replace(/\s+/g, "-"), "3mo")),
        ];
        return { output: lines.join("\n") };
      }
      return { output: `kubectl: unsupported args '${args.join(" ")}' — try: kubectl get pods`, error: true };
    }
    case "docker": {
      if (args.join(" ") === "ps") {
          const lines = [
            "CONTAINER ID   IMAGE                 COMMAND       STATUS         PORTS     NAMES",
          containerLine("a1b2c3d4e5f6", "go-microservice", "nference-backend"),
          containerLine("f6e5d4c3b2a1", "mern-stack", "event-management-system"),
          containerLine("9c8b7a6d5e4f", "react-node-k8s", "aatulya-bharat"),
        ];
        return { output: lines.join("\n") };
      }
      return { output: `docker: unsupported args '${args.join(" ")}' — try: docker ps`, error: true };
    }
    case "sudo": {
      if (args.join(" ") === "hire-me") {
        return { output: `[sudo] permission granted.\nreach out: ${profile.email}` };
      }
      return { output: `sudo: ${args.join(" ") || "a command is required"}`, error: true };
    }
    case "echo": {
      return {output: args.join(" ")}
    }
    default:
      return { output: `bash: ${cmd}: command not found`, error: true };
  }
}

export default function TryShell() {
  const [lines, setLines] = useState([
    { type: "comment", text: "# Welcome. This is a real shell." },
    { type: "comment", text: "# Type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIndex, setHistIndex] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const submit = () => {
    const cmd = input;
    const result = runCommand(cmd, history);
    const newHistory = cmd.trim() ? [...history, cmd.trim()] : history;
    setHistory(newHistory);
    setHistIndex(null);

    if (result.clear) {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { type: "input", text: cmd },
        ...(result.output ? [{ type: result.error ? "error" : "output", text: result.output }] : []),
      ]);
    }
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = histIndex === null ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex === null) return;
      const next = histIndex + 1;
      if (next >= history.length) {
        setHistIndex(null);
        setInput("");
      } else {
        setHistIndex(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ border: "1px solid var(--hairline-strong)", background: "#080A0F" }}
      onClick={() => inputRef.current?.focus()}
    >
      <div
        className="flex items-center gap-1.5 px-3 py-2"
        style={{ background: "var(--panel)", borderBottom: "1px solid var(--hairline)" }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--coral)" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--amber)" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--teal)" }} />
        <span className="ml-3 font-mono text-xs" style={{ color: "var(--text-dim)" }}>
          {PROMPT}
        </span>
      </div>

      <div ref={scrollRef} className="font-mono text-sm px-4 py-3 h-80 overflow-y-auto">
        {lines.map((line, i) => {
          if (line.type === "comment")
            return (
              <div key={i} style={{ color: "var(--text-dim)" }}>
                {line.text}
              </div>
            );
          if (line.type === "input")
            return (
              <div key={i} className="flex gap-2">
                <span style={{ color: "var(--amber)" }}>{PROMPT}:~$</span>
                <span style={{ color: "var(--text-primary)" }}>{line.text}</span>
              </div>
            );
          return (
            <pre
              key={i}
              className="whitespace-pre-wrap break-words"
              style={{ color: line.type === "error" ? "var(--coral)" : "var(--text-secondary)", margin: 0 }}
            >
              {line.text}
            </pre>
          );
        })}

        <div className="flex gap-2 items-center">
          <span style={{ color: "var(--amber)" }}>{PROMPT}:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoFocus
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Shell command input"
            className="flex-1 bg-transparent outline-none"
            style={{ color: "var(--text-primary)", caretColor: "var(--amber)" }}
          />
        </div>
      </div>
    </div>
  );
}

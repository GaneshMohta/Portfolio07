import { useEffect, useRef, useState } from "react";
import { profile } from "../data";
import {
  FS,
  resolvePath,
  getNode,
  HELP_TEXT,
  KUBECTL_PODS,
  DOCKER_PS,
  NEOFETCH,
} from "../shellData";

const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cd",
  "cat",
  "pwd",
  "clear",
  "history",
  "kubectl",
  "docker",
  "neofetch",
  "resume",
  "contact",
  "sudo",
];

function pathStr(pathArr) {
  return pathArr.join("/").replace("~/", "~/");
}

function runCommand(raw, cwd, history) {
  const tokens = raw.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return { lines: [], cwd, clear: false, download: false };
  const [cmd, ...args] = tokens;

  switch (cmd) {
    case "help":
      return { lines: HELP_TEXT, cwd, clear: false, download: false };

    case "whoami":
      return {
        lines: [profile.name, profile.role, profile.summary],
        cwd,
        clear: false,
        download: false,
      };

    case "pwd":
      return { lines: [pathStr(cwd)], cwd, clear: false, download: false };

    case "clear":
      return { lines: [], cwd, clear: true, download: false };

    case "history":
      return {
        lines: history.length ? history.map((h, i) => `  ${i + 1}  ${h}`) : ["(empty)"],
        cwd,
        clear: false,
        download: false,
      };

    case "ls": {
      const target = resolvePath(args[0], cwd);
      const node = getNode(target);
      if (!node) return { lines: [`ls: cannot access '${args[0]}': No such file or directory`], cwd, clear: false, download: false, isError: true };
      if (node.type === "file") return { lines: [args[0]], cwd, clear: false, download: false };
      const entries = Object.entries(node.children).map(([name, n]) =>
        n.type === "dir" ? `${name}/` : name
      );
      return { lines: [entries.join("  ")], cwd, clear: false, download: false };
    }

    case "cd": {
      if (!args[0]) return { lines: [], cwd: ["~"], clear: false, download: false };
      const target = resolvePath(args[0], cwd);
      const node = getNode(target);
      if (!node)
        return { lines: [`bash: cd: ${args[0]}: No such file or directory`], cwd, clear: false, download: false, isError: true };
      if (node.type !== "dir")
        return { lines: [`bash: cd: ${args[0]}: Not a directory`], cwd, clear: false, download: false, isError: true };
      return { lines: [], cwd: target, clear: false, download: false };
    }

    case "cat": {
      if (!args[0]) return { lines: ["cat: missing file operand"], cwd, clear: false, download: false, isError: true };
      const target = resolvePath(args[0], cwd);
      const node = getNode(target);
      if (!node) return { lines: [`cat: ${args[0]}: No such file or directory`], cwd, clear: false, download: false, isError: true };
      if (node.type === "dir") return { lines: [`cat: ${args[0]}: Is a directory`], cwd, clear: false, download: false, isError: true };
      return { lines: node.content.split("\n"), cwd, clear: false, download: false };
    }

    case "kubectl":
      if (args.join(" ") === "get pods") return { lines: KUBECTL_PODS, cwd, clear: false, download: false };
      return { lines: ["kubectl: unsupported. try: kubectl get pods"], cwd, clear: false, download: false, isError: true };

    case "docker":
      if (args[0] === "ps") return { lines: DOCKER_PS, cwd, clear: false, download: false };
      return { lines: ["docker: unsupported. try: docker ps"], cwd, clear: false, download: false, isError: true };

    case "neofetch":
      return { lines: NEOFETCH, cwd, clear: false, download: false };

    case "resume":
      return { lines: ["downloading resume.pdf..."], cwd, clear: false, download: true };

    case "contact":
      return {
        lines: [profile.email, profile.github, profile.linkedin],
        cwd,
        clear: false,
        download: false,
      };

    case "sudo":
      if (args.join(" ") === "hire-me")
        return { lines: ["permission granted. scroll up to 'contact' — let's talk 🙂"], cwd, clear: false, download: false };
      return { lines: [`sudo: ${args.join(" ") || "a command is required"}`, "[sudo] password for ganesh: (this one's not for sale)"], cwd, clear: false, download: false, isError: true };

    default:
      return {
        lines: [`bash: ${cmd}: command not found`, "type 'help' to see available commands"],
        cwd,
        clear: false,
        download: false,
        isError: true,
      };
  }
}

export default function Shell() {
  const [cwd, setCwd] = useState(["~"]);
  const [log, setLog] = useState([]); // { cwd, cmd, lines, isError }
  const [cmdHistory, setCmdHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(null);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [log]);

  const focusInput = () => inputRef.current?.focus();

  const submit = (raw) => {
    const result = runCommand(raw, cwd, cmdHistory);
    if (result.download) {
      const a = document.createElement("a");
      a.href = "/resume.pdf";
      a.download = "resume.pdf";
      a.click();
    }
    if (raw.trim()) setCmdHistory((h) => [...h, raw.trim()]);
    setHistIdx(null);
    if (result.clear) {
      setLog([]);
    } else {
      setLog((l) => [...l, { cwd: pathStr(cwd), cmd: raw, lines: result.lines, isError: result.isError }]);
    }
    setCwd(result.cwd);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      submit(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = histIdx === null ? cmdHistory.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === null) return;
      const next = histIdx + 1;
      if (next >= cmdHistory.length) {
        setHistIdx(null);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const trimmed = input.trim();
      if (!trimmed) return;

      const tokens = input.split(/\s+/);
      if (tokens.length === 1) {
        // Autocomplete command name
        const first = tokens[0];
        const match = COMMANDS.find((c) => c.startsWith(first) && c !== first);
        if (match) setInput(match);
      } else if (tokens.length === 2 && (tokens[0] === "cd" || tokens[0] === "cat" || tokens[0] === "ls")) {
        // Autocomplete file or directory in current directory
        const cmd = tokens[0];
        const target = tokens[1];

        // Resolve target parent path and search term
        const lastSlash = target.lastIndexOf("/");
        let searchDir = cwd;
        let searchPrefix = target;

        if (lastSlash !== -1) {
          const pathPrefix = target.slice(0, lastSlash) || "~";
          searchDir = resolvePath(pathPrefix, cwd);
          searchPrefix = target.slice(lastSlash + 1);
        }

        const node = getNode(searchDir);
        if (node && node.type === "dir") {
          const matches = Object.entries(node.children)
            .filter(([name, n]) => {
              if (cmd === "cd" && n.type !== "dir") return false; // cd only matches dirs
              return name.startsWith(searchPrefix);
            })
            .map(([name]) => name);

          if (matches.length === 1) {
            const completed = matches[0];
            const suffix = lastSlash !== -1 ? target.slice(0, lastSlash + 1) : "";
            setInput(`${cmd} ${suffix}${completed}`);
          }
        }
      }
    }
  };

  return (
    <div
      onClick={focusInput}
      className="rounded-lg overflow-hidden crt-screen"
      style={{ background: "#0A0D12", border: "1px solid var(--hairline-strong)" }}
    >
      <div className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid var(--hairline)" }}>
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--coral)", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--amber)", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: 999, background: "var(--teal)", display: "inline-block" }} />
        <span className="font-mono text-xs ml-2" style={{ color: "var(--text-dim)" }}>
          bash — ganesh@portfolio
        </span>
      </div>

      <div ref={scrollRef} className="font-mono text-sm p-4 h-80 overflow-y-auto" style={{ color: "var(--text-secondary)" }}>
        <div className="mb-3" style={{ color: "var(--text-dim)" }}>
          # type 'help' to see available commands · try 'kubectl get pods' or 'docker ps'
        </div>

        {log.map((entry, i) => (
          <div key={i} className="mb-2">
            <div>
              <span style={{ color: "var(--amber)" }} className="crt-glow">{entry.cwd}</span>
              <span style={{ color: "var(--text-dim)" }}>$ </span>
              <span style={{ color: "var(--text-primary)" }} className="crt-glow">{entry.cmd}</span>
            </div>
            {entry.lines.map((line, j) => (
              <div key={j} style={{ color: entry.isError ? "var(--coral)" : "var(--text-secondary)", whiteSpace: "pre-wrap" }}>
                {line}
              </div>
            ))}
          </div>
        ))}

        <div className="flex items-baseline gap-1">
          <span style={{ color: "var(--amber)" }} className="crt-glow">{pathStr(cwd)}</span>
          <span style={{ color: "var(--text-dim)" }}>$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            aria-label="Shell command input"
            className="flex-1 bg-transparent border-none outline-none font-mono text-sm crt-glow"
            style={{ color: "var(--text-primary)", caretColor: "var(--amber)" }}
          />
        </div>
      </div>
    </div>
  );
}

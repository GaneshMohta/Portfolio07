import { profile, experience, skills, research, projects } from "./data";

// --- fake filesystem -------------------------------------------------
const experienceContent = experience
  .map(
    (job) =>
      `# ${job.company} — ${job.role}\n${job.period} · ${job.location}\n${job.bullets
        .map((b) => `- ${b}`)
        .join("\n")}`
  )
  .join("\n\n");

const skillsContent = JSON.stringify(skills, null, 2);

const researchContent = `${research.title}\n(${research.venue})\n\n${research.description}`;

const contactContent = `email     ${profile.email}\ngithub    ${profile.github}\nlinkedin  ${profile.linkedin}`;

function projectReadme(p) {
  return `# ${p.name}${p.tagline ? `\n${p.tagline}` : ""}\n\nstack: ${p.stack.join(
    ", "
  )}\n\n${p.bullets.map((b) => `- ${b}`).join("\n")}`;
}

export const FS = {
  type: "dir",
  children: {
    "experience.log": { type: "file", content: experienceContent },
    "skills.json": { type: "file", content: skillsContent },
    "research.md": { type: "file", content: researchContent },
    "contact.txt": { type: "file", content: contactContent },
    "resume.pdf": { type: "file", content: "[binary] — run `resume` to download it" },
    projects: {
      type: "dir",
      children: Object.fromEntries(
        projects.map((p) => [
          p.name.toLowerCase().replace(/\s+/g, "-"),
          { type: "dir", children: { "README.md": { type: "file", content: projectReadme(p) } } },
        ])
      ),
    },
  },
};

export function resolvePath(target, cwd) {
  if (!target) return cwd;
  if (target === "~") return ["~"];
  let parts = target.startsWith("~") ? target.slice(1).split("/").filter(Boolean) : [...cwd.slice(1)];
  if (!target.startsWith("~")) {
    for (const seg of target.split("/").filter(Boolean)) {
      if (seg === "..") parts.pop();
      else if (seg !== ".") parts.push(seg);
    }
  }
  return ["~", ...parts];
}

export function getNode(pathArr) {
  let node = FS;
  for (const seg of pathArr.slice(1)) {
    if (node.type !== "dir" || !node.children[seg]) return null;
    node = node.children[seg];
  }
  return node;
}

// --- command outputs ---------------------------------------------------
export const HELP_TEXT = [
  "available commands:",
  "  help                 show this list",
  "  whoami               who am I",
  "  ls [path]            list a directory",
  "  cd <path>            change directory",
  "  cat <file>           print a file",
  "  pwd                  print working directory",
  "  clear                clear the screen",
  "  history              show command history",
  "  kubectl get pods      list running \"pods\" (projects)",
  "  docker ps            list running \"containers\" (stack)",
  "  neofetch             system info card",
  "  resume               download resume.pdf",
  "  contact              show contact info",
];

export const KUBECTL_PODS = [
  "NAME                              READY   STATUS      RESTARTS   AGE",
  "vormir-go-microservices-7f9b       1/1     Running     0          6mo",
  "event-management-system-x1         1/1     Running     0          9mo",
  "aatulya-bharat-x2                  1/1     Running     0          7mo",
  "ieee-research-paper-x3             1/1     Completed   0          1y",
];

export const DOCKER_PS = [
  "CONTAINER ID   IMAGE             STATUS          NAMES",
  "a1b2c3d4e5f6   golang:1.22       Up 6 months     vormir-api",
  "b2c3d4e5f6a7   node:20-alpine    Up 9 months     event-mgmt-system",
  "c3d4e5f6a7b8   node:20-alpine    Up 7 months     aatulya-bharat",
];

export const NEOFETCH = [
  "        ___           ganesh@portfolio",
  "       /  /\\          -----------------",
  "      /  /  \\         OS: React 18 (Vite)",
  "     /__/    \\        Languages: Go, Java, Python, JavaScript",
  "     \\  \\    /        Infra: Docker, Kubernetes, GitHub Actions",
  "      \\  \\  /         Observability: Prometheus, Grafana, Elasticsearch",
  "       \\  \\/          Uptime: building since 2022",
  "        \\/            Status: open to new-grad SWE roles",
];

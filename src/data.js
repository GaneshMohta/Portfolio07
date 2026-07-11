export const profile = {
  name: "Ganesh Mal K",
  role: "Software Engineer, New Grad",
  phone: "+91 6374620670",
  email: "ganeshmohta3@gmail.com",
  github: "github.com/GaneshMohta",
  linkedin: "linkedin.com/in/ganeshmohta3",
  summary:
    "Software engineer experienced in building high-performance Go microservices and full-stack applications with React and Node.js. Focused on reliable backend systems, CI/CD automation, and instrumenting services for performance at scale. Published IEEE research on AI-driven IoT systems.",
};

export const metrics = [
  { label: "p99 latency error margin fixed", value: "0.099 → 0.001", tag: "METRIC" },
  { label: "incident response time reduced", value: 40, suffix: "%", tag: "METRIC" },
  { label: "unit test coverage, core service", value: 70, suffix: "%", tag: "METRIC" },
  { label: "integration coverage across app", value: 58, suffix: "%", tag: "METRIC" },
  { label: "LeetCode problems solved", value: 600, suffix: "+", tag: "EVENT" },
];

export const experience = [
  {
    company: "nference",
    role: "Software Engineer Intern",
    stack:  "Go, Python, Bash, Docker, Git, CI/CD, Grafana, Prometheus, Kubernetes",
    location: "Bangalore, India",
    period: "Jan 2026 — Jun 2026",
    bullets: [
      "Developed and maintained production Go microservices for Service responsible for managing creation workflows and dtfferent level of privileged access permissions, a clinical AI platform handling high-throughput cohort data queries with strict reliability requirements.",
      "Implemented Prometheus Summary instrumentation tracking p25/p50/p75/p90/p99 latency across all API endpoints, Elasticsearch fetches, and external bucket storage calls — the team's first structured view of where time was spent.",
      "Identified and fixed a misconfigured p99 quantile error margin (0.099 → 0.001), turning a meaningless estimate into actionable latency data.",
      "Achieved 70% unit test coverage on a core service and grew integration coverage to 58% using Elasticsearch mocking and mitmproxy-based external call simulation.",
      "Automated CI/CD with GitHub Actions enforcing test execution, static analysis, and coverage thresholds on every commit.",
      "Traced and resolved race conditions in Go microservices, cutting incident response time by 40%.",
    ],
  },
];

export const projects = [
  {
    name: "Event Management System",
    stack: ["React", "Node.js", "MongoDB", "JWT", "D3.js"],
    bullets: [
      "Full-stack MERN platform with role-based access control (JWT) separating user and admin workflows.",
      "Interactive D3.js analytics dashboard for admins to track key event metrics.",
      "Razorpay integration for secure booking payments.",
      "Mobile-responsive UI with Tailwind CSS across device sizes.",
      "GitHub Actions + Docker CI/CD to a Kubernetes cluster, cutting release time by 40%.",
    ],
  },
  {
    name: "Aatulya Bharat",
    tagline: "E-commerce, blogging & tourism platform",
    stack: ["React", "Node.js", "OAuth", "Gemini API", "Cloudinary", "JWT", "MongoDB"],
    bullets: [
      "Unified platform for Indian cultural tourism: e-commerce, AI-driven blogging, and travel content.",
      "JWT + OAuth dual authentication securing all private dashboard endpoints; Razorpay SDK for checkout.",
      "Gemini API for real-time, culturally contextual content generation; Cloudinary CDN for media delivery.",
      "Deployed on Kubernetes with Grafana instrumentation for real-time production monitoring.",
    ],
  },
];

export const skills = {
  Languages: ["Java", "Go", "Python", "JavaScript", "HTML", "CSS", "Bash"],
  "Backend & Frameworks": ["Node.js", "Express.js", "REST APIs"],
  Databases: ["SQL", "MongoDB", "Elasticsearch", "Redis"],
  Frontend: ["React", "Tailwind CSS"],
  "Tools & DevOps": ["Git", "Docker", "Postman", "Grafana", "GitHub Actions", "Kubernetes", "Linux"],
};

export const research = {
  title: "Intelligent IoT and AI-Driven Ambulance Dispatch and Traffic Preemption System",
  venue: "IEEE",
  description:
    "Research on an AI-driven system for ambulance dispatch and traffic signal preemption using IoT sensor networks, aimed at reducing emergency response time in urban traffic conditions.",
};

export const education = {
  school: "Sri Eshwar College of Engineering",
  degree: "B.E., Electrical and Electronics Engineering",
  location: "Coimbatore, India",
  period: "2022 — 2026",
  gpa: "8.0",
  coursework: ["Data Structures & Algorithms", "OOP", "Computer Networks", "DBMS", "Operating Systems"],
};

export const leetcode = {
  maxRating: 1550,
  solved: "600+",
  highestRank: 1072,
  contest: "Bi-weekly Contest 152",
  profileUrl: "https://leetcode.com/",
};

export const achievements = [
  "Published IEEE research paper on AI-driven ambulance dispatch and traffic preemption.",
  "LeetCode: max rating 1550, 600+ problems solved, highest rank 1072 (Bi-weekly Contest 152).",
  "Completed Computer Networking and Internet Protocol — NPTEL certification.",
];

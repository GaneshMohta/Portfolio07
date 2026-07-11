# Ganesh Mal K — Terminal / Log-Stream Portfolio

A single-page portfolio built like an observability dashboard's log stream — the aesthetic
comes from your own Prometheus/Grafana work. Instead of typing terminal commands, visitors
click suggestion chips (experience, projects, skills, research, leetcode, resume, contact)
which is friendly for non-technical recruiters while still signaling "this person builds
real systems."

## Stack
- React + Vite
- Tailwind CSS v4
- lucide-react (icons)
- IBM Plex Mono / IBM Plex Sans (Google Fonts)

## Run locally
```bash
npm install
npm run dev
```
Visit the printed localhost URL.

## Before you deploy
1. Update contact info in `src/data.js` — the LinkedIn URL is a placeholder
   (linkedin.com/in/ganeshmohta3), swap it for your real profile URL.
2. Swap the resume file — replace `public/resume.pdf` with your latest resume
   (same filename, or update the link in `src/App.jsx`'s resume section).
3. Optional: adjust `src/data.js` any time your experience/projects change — all content
   lives in that one file, nothing is hardcoded in components.

## Deploy (recommended: Vercel)
1. Push this project to a GitHub repo.
2. Go to vercel.com, "Add New Project", import the repo.
3. Framework preset: Vite (auto-detected). No env vars needed.
4. Deploy — you'll get a your-project.vercel.app URL, and can attach a custom domain later
   for free.

### Alternative: GitHub Pages
```bash
npm install -D gh-pages
# add to package.json scripts: "deploy": "vite build && gh-pages -d dist"
npm run deploy
```
Then enable Pages in the repo settings (source: gh-pages branch).

## Structure
```
src/
  data.js                 - all resume content (edit this to update the site)
  components/
    BootSequence.jsx       - one-time boot animation on load
    CommandNav.jsx          - sticky suggestion-chip nav bar
    LogSection.jsx          - reusable "log entry" section header
    MetricsStrip.jsx        - animated counters for your real metrics (signature element)
  App.jsx                  - page assembly and section content
```

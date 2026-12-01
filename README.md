# Dual-Identity Portfolio | Chinmai Goutham K V (Shny Fx)

A production-ready, dual-identity portfolio for **Chinmai Goutham K V**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

The website supports two distinct identities that switch dynamically without page reload:
1. **Developer Mode**: Tailored for recruiters, tech leads, and hiring managers with a cool electric cyan/blue technical aesthetic.
2. **Editor Mode (Shny Fx)**: Tailored for post-production clients, creative directors, and creators with a warm cinematic amber/magenta aesthetic.

---

## 🚀 Quick Start

```bash
# Install dependencies (already installed locally)
npm install

# Start the development server
npm run dev
# Open http://localhost:3000 in your browser

# Run content verification (checks all content/*.json files against Zod schemas)
npm run validate:content

# Type check
npm run type-check

# Lint check
npm run lint

# Production build
npm run build
```

---

## 🛠️ Content Management (No React Code Edits Required)

All portfolio data lives in `/content/*.json`. You never need to touch React components to add or update projects or client videos.

### 1. Interactive CLI Helpers

#### Adding a Video (`npm run add:video`)
Run:
```bash
npm run add:video
```
The CLI will interactively ask for:
- Video URL (YouTube, YouTube Shorts, Vimeo, Google Drive preview, Instagram, or local `/videos/...`)
- Title & client name
- Category (`Reels/Shorts`, `Client Work`, `Motion/VFX`, `Long-form`, `Personal Edits`, `Showreel`)
- Orientation (auto-detected for YouTube Shorts and Instagram Reels)
- Software/tools used (e.g. Premiere Pro, After Effects, DaVinci Resolve)
- Whether to feature the item or include Before/After comparison links

It validates with Zod and appends directly to `content/videos.json`.

#### Adding a Software Project (`npm run add:project`)
Run:
```bash
npm run add:project
```
The CLI will prompt for:
- Project title & year
- Summary and bullet highlights
- Tech stack tags
- GitHub repository URL & Live demo URL

It validates with Zod and appends directly to `content/projects.json`.

---

### 2. Local Admin Dashboard (`/admin`)

When running in development (`npm run dev`), visit:
[http://localhost:3000/admin](http://localhost:3000/admin)

This provides a full web interface to:
- View all existing projects and video items
- Add new items via web forms
- Delete items
- Changes are validated through server-side Zod routes (`/api/content`) and saved immediately to disk.

*(Note: For security and static deployment safety, the `/admin` route automatically returns 404 in production).*

---

### 3. Manual JSON Editing

You can also edit the JSON files in `/content` directly:

#### Example: Adding a video to `content/videos.json`
```json
{
  "id": "nike-spec-ad",
  "title": "Commercial Kinetic Spec Edit",
  "client": "Nike Spec",
  "category": "Client Work",
  "url": "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  "thumbnail": "",
  "orientation": "horizontal",
  "description": "Dynamic sound design, speed ramps, and high-impact product tracking.",
  "tools": ["Premiere Pro", "After Effects", "DaVinci Resolve"],
  "date": "2026-05-01",
  "featured": true,
  "testimonial": {
    "quote": "Incredible turnaround and rhythmic precision.",
    "author": "Creative Director",
    "role": "Brand Studio"
  }
}
```

#### Example: Adding a project to `content/projects.json`
```json
{
  "id": "distributed-task-worker",
  "title": "High-Throughput Distributed Task Engine",
  "year": 2026,
  "summary": "Distributed async task queue in Go and Redis handling 50k jobs/sec.",
  "highlights": [
    "Implemented lock-free ring buffer for job scheduling.",
    "Prometheus metrics scraping and Grafana health dashboards."
  ],
  "tech": ["Go", "Redis", "Docker", "Prometheus"],
  "repoUrl": "https://github.com/Chinmai-05/distributed-task-worker",
  "demoUrl": "",
  "videoUrl": "",
  "images": [],
  "featured": true
}
```

Always run `npm run validate:content` after editing manually to ensure there are no syntax or schema errors.

---

## 🌐 Deploying to Vercel

1. Commit and push your code to your GitHub repository:
   ```bash
   git add .
   git commit -m "feat: complete dual-identity portfolio"
   git push origin main
   ```
2. Go to [Vercel](https://vercel.com) and click **"Add New" -> "Project"**.
3. Select your repository (`Portfolio`).
4. Framework Preset: **Next.js**.
5. (Optional) Set Environment Variables:
   - `NEXT_PUBLIC_WEB3FORMS_KEY`: your Web3Forms access key (for contact form submissions).
6. Click **Deploy**.

Any future git push will trigger an automated build and deployment!

---

## 📋 Checklist of Placeholders to Replace

Before your public launch, review and replace these placeholders:
- [ ] `public/resume.pdf` — Replace with your real resume PDF.
- [ ] `content/contact.json` — Add your real contact email and optionally your Web3Forms or Formspree access key.
- [ ] `content/projects.json` — Update `repoUrl` and `demoUrl` fields with your actual repository links.
- [ ] `content/videos.json` — Replace the 6 seeded `[PLACEHOLDER]` video entries with your genuine YouTube, Vimeo, Drive, or Instagram video links.
- [ ] `content/skills.json` — Review and customize the `editor` skills list to match your exact toolchain.

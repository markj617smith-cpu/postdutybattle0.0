# Post Duty — Frontend Project

This is the complete, deploy-ready frontend for Post Duty. It is a Vite + React
project. Everything needed to run it locally and put it live on Vercel is here.

> Status: prototype frontend. Data is placeholder — no backend yet. Accounts,
> posts, uploads, and messages do not persist. That is expected at this stage.
> See the Master Spec for the full roadmap.

---

## What's in here

```
postduty-app/
  index.html        — page entry point
  package.json      — project + dependency list
  vite.config.js    — build tool config
  vercel.json       — tells Vercel how to serve the app
  src/
    main.jsx        — React entry point
    PostDuty.jsx    — the entire app (all screens)
```

---

## Option A — Just see it on your computer first

You need Node.js installed (https://nodejs.org — get the "LTS" version).
Then, in a terminal, inside this folder:

```
npm install
npm run dev
```

It will print a local address like `http://localhost:5173`.
Open that in your browser. The app runs. Edit and it reloads live.

To stop it: press Ctrl + C in the terminal.

---

## Option B — Put it live on postdutybattle.com (Vercel)

You do NOT need the terminal for this. Two routes:

### B1 — Drag-and-drop (simplest, no GitHub)

1. On your computer, run `npm install` then `npm run build` once
   (this creates a `dist` folder — the finished website).
2. Go to https://vercel.com and sign up / log in (free).
3. Look for the "deploy" / "new project" option that accepts a folder upload,
   and drop in the `dist` folder.
4. Vercel gives you a live URL in seconds.

### B2 — GitHub connection (recommended — auto-updates)

1. Put this `postduty-app` folder in a GitHub repository.
   (GitHub Desktop app makes this clickable — no terminal needed.)
2. Go to https://vercel.com → "Add New Project" → "Import" your repo.
3. Vercel auto-detects Vite. Leave all settings at their defaults:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click "Deploy". Done — you get a live `.vercel.app` URL.
5. Every time you push changes to GitHub, Vercel rebuilds automatically.

### Connecting your domain (postdutybattle.com)

After the app is live on a `.vercel.app` URL:

1. In your Vercel project → Settings → Domains.
2. Add `postdutybattle.com`.
3. Vercel shows you DNS records to enter.
4. Go to wherever you bought the domain, find the DNS settings,
   and enter the records exactly as Vercel shows them.
5. Wait a bit (can take minutes to a few hours). Vercel marks it active.

---

## What comes next (not in this project yet)

This frontend has no backend. Nothing is saved. To make it real:

1. Supabase — accounts, login, database, file uploads, verification.
2. Stripe — payments for jobs, Wishes donations, premium.

See the Post Duty Master Spec, Section 5 (System Architecture) and
Section 15 (Priority Roadmap), for the full build order.

---

## Notes

- This is a single-file app (`src/PostDuty.jsx`). That was right for the
  prototype. Before backend work, the Master Spec recommends splitting it
  into components/pages/data/styles — best done at the start of the
  Supabase step.
- The app loads its fonts from Google Fonts at runtime — an internet
  connection is needed for the typography to display correctly.

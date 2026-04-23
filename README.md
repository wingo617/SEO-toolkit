# Concepcion.Work SEO Toolkit

AI-powered SEO tools for dental marketing — Schema Markup Generator and SEO Audit Brief Generator.

## Deploy to Vercel

### Option 1: GitHub → Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   cd seo-toolkit
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/seo-toolkit.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repo
   - Click **Deploy** — no config needed, Vercel auto-detects Next.js

3. Your site will be live at `https://seo-toolkit.vercel.app` (or custom domain)

### Option 2: Vercel CLI (Quick Deploy)

```bash
npm i -g vercel
cd seo-toolkit
vercel
```

Follow the prompts. Done.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Custom Domain

In Vercel Dashboard → Your Project → Settings → Domains → Add your domain (e.g., `tools.concepcion.work`)

## Tools Included

- **Schema Markup Generator** (`/schema`) — Generate JSON-LD for Dentist, Orthodontist, FAQ, Service, and Breadcrumb schema types
- **SEO Audit Brief Generator** (`/audit`) — 39-point checklist with scoring, notes, and exportable audit briefs

## Stack

- Next.js 14 (App Router)
- React 18
- Pure CSS (no Tailwind dependency)
- Zero external UI libraries

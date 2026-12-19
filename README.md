# Muhammad Haris Zubair — Portfolio

Personal portfolio site. Next.js 15 (App Router), TypeScript and Tailwind CSS v4. A single page with smooth-scroll sections, a light/dark theme toggle and a downloadable resume. There's no backend, database, CMS, analytics or cookies.

## Edit the content

All text lives in one typed file: **`src/data/profile.ts`**. Change the headline, experience, projects, skills, etc. there. You don't need to touch any component.

## Add your resume

Your CV is at **`public/resume.pdf`**. Every "Download resume" button links to `/resume.pdf`. To update it, replace that file with a new PDF of the same name, then commit and push.

## Run locally

Requires Node.js 18.18+ (20 or 22 recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run build      # production build (also runs type-checking and lint)
npm run start      # serve the production build locally
npm run typecheck  # TypeScript only
npm run lint       # ESLint only
```

## Deploy to Vercel

1. **Push to GitHub.** Create a new empty repository on GitHub (for example `portfolio`), then from this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. **Import into Vercel.** Sign in at https://vercel.com with your GitHub account, then go to **Add New… → Project**. Pick the repository and click **Import**.
3. **Keep the defaults.** Vercel detects Next.js automatically (Build command `next build`, Output `.next`). Nothing needs changing.
4. **Click Deploy.** After about a minute you get a live URL like `https://portfolio-xyz.vercel.app`.
5. **Updates are automatic.** Every `git push` to `main` redeploys the site.

## Add a custom domain

1. In Vercel, open the project and go to **Settings → Domains**.
2. Enter your domain (for example `hariszubair.dev`) and click **Add**.
3. Vercel shows the DNS records to create at your domain registrar. Usually that's:
   - apex domain (`hariszubair.dev`): an **A** record pointing to the IP Vercel shows, and
   - `www`: a **CNAME** record pointing to the value Vercel shows (for example `cname.vercel-dns.com`).

   Or switch the domain's nameservers to Vercel's if you'd rather Vercel manage DNS.
4. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically.
5. **Set the site URL** so SEO tags, the sitemap and the social preview use your domain. In **Settings → Environment Variables**, add:
   ```
   NEXT_PUBLIC_SITE_URL = https://hariszubair.dev
   ```
   Then redeploy (**Deployments → … → Redeploy**).

   Without this variable, the site falls back to Vercel's production URL automatically.

## What's included

- **SEO:** `<title>`, meta description, canonical URL, Open Graph and Twitter card tags. A generated 1200×630 social preview image (`src/app/opengraph-image.tsx`), an "HZ" favicon (`src/app/icon.svg`), `/sitemap.xml`, `/robots.txt` and JSON-LD `Person` schema.
- **Theme:** follows the visitor's system light/dark setting until they use the toggle, then remembers their choice. No flash of the wrong theme on load.
- **Accessibility:** semantic landmarks and headings, a skip link, visible focus rings, a keyboard-operable mobile menu (Esc closes it), alt-free decorative icons marked `aria-hidden`, and WCAG AA contrast in both themes.
- **Motion:** subtle fade-in on scroll only. It's turned off for visitors who set "reduce motion", and content stays visible if JavaScript is off.
- **Privacy:** no analytics, tracking, cookies or third-party requests. Fonts (Geist) are self-hosted.

## Project structure

```
src/
  app/
    layout.tsx            # fonts, metadata, theme bootstrap
    page.tsx              # all sections
    globals.css           # Tailwind + accent palette + fade-in
    icon.svg              # "HZ" favicon
    opengraph-image.tsx   # social preview image
    twitter-image.tsx
    sitemap.ts
    robots.ts
  components/
    Nav.tsx  ThemeToggle.tsx  Reveal.tsx  Icons.tsx
  data/
    profile.ts            # ← all site content
public/
  resume.pdf              # your CV (replace to update)
```

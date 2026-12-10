# Khushbutara | Portfolio

Next.js (App Router) + TypeScript + Tailwind + Motion. **All content lives in `src/data/portfolio.json`.**

## Run
```bash
npm install
cp .env.example .env.local   # add your Resend key + recipient email
npm run dev
```

## Edit content
- Everything (text, nav, skills, projects, experience, process, social links) is in `src/data/portfolio.json`; types are in `src/types/portfolio.ts`.
- Add a project: append an object to `projects.items` (image goes in `public/projects/`). Its detail page `/projects/<slug>` is generated automatically.
- Empty `liveUrl`, `sourceUrl`, `hero.profileImage.src`, or `testimonials.items` hide those elements.
- Skill logos use [Simple Icons](https://simpleicons.org) slugs (`logo`); use `icon` (a Lucide name registered in `components/Icon.tsx`) when there is no logo.
- Replace `public/resume.pdf` and the placeholder artwork in `public/projects/`. Replace every `[bracketed]` placeholder.
- Set `meta.siteUrl` to your real domain.

## Deploy
Push to GitHub, import in Vercel, add the three env vars from `.env.example`. For production email, verify a domain in Resend and set `CONTACT_FROM_EMAIL`.

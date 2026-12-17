# Geremy Gonzales — Portfolio

Personal portfolio site: profile, skills, experience timeline and sample client websites.

**Live:** https://g3remygonzales-cell.github.io/profile/

Built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/profile/
npm run build      # production build in dist/
```

## Editing content

- **Text, skills, experience:** `src/data/profile.ts`
- **Portfolio sites:** `src/data/projects.json`
- **Profile photo:** `src/assets/profile.webp`

### Adding or refreshing project screenshots

```bash
npx playwright install chromium            # first time only
node scripts/screenshot-projects.mjs <slug> # capture one site (or --force for all)
```

The script saves `public/projects/<slug>.jpg`. Convert it to an 800×500 `.webp` with the same name (e.g. on [squoosh.app](https://squoosh.app)) and delete the `.jpg`. A project without a screenshot shows a gradient placeholder card.

## Deployment

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Using a custom domain? Set `base: '/'` in `vite.config.ts` and update the URLs in `index.html`.

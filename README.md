# Souhayl Hersi — Portfolio Hub

Bilingual (English / French) static portfolio hub built with **Astro 5** and **TypeScript**, deployed to GitHub Pages.

- **Live URL:** https://so123456789.github.io/SouhaylHersi_Portfolio/
- **French Route:** https://so123456789.github.io/SouhaylHersi_Portfolio/fr/

## Project Structure

- `astro.config.mjs` — Static site configuration (`base`, `site`, `trailingSlash`, EN/FR i18n routing)
- `public/` — Static assets served verbatim (`images/image_SH.jpeg`, `Souhayl_Hersi_Resume.pdf`, `favicon.svg`)
- `src/pages/` — Astro pages (EN default locale at `/` and FR at `/fr/`)
- `src/data/` — Strongly typed bilingual copy and flagship project definitions
- `.github/workflows/deploy.yml` — GitHub Actions workflow building `dist/` and deploying to GitHub Pages

## Local Development

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Build static site into dist/
npm run preview  # Preview the production build locally
```

## Adding Flagship Projects

Project cards are driven by `src/data/projects.ts`. To add or publish a standalone flagship project, add or update an entry in the exported projects array with:

- `id`: unique kebab-case identifier
- `status`: `'live'` or `'in-development'`
- `title`, `tagline`, `description`, `architectureFocus`: localized EN/FR strings
- `stack`: array of primary technologies
- `repoUrl` *(optional)*: link to the standalone GitHub repository
- `liveUrl` *(optional)*: link to the deployed live application

## GitHub Pages Setup

After merging changes into `main`, switch the repository's GitHub Pages publishing source to **GitHub Actions**:

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Pushing to `main` (or running the **Deploy to GitHub Pages** workflow manually via `workflow_dispatch`) will build and deploy `dist/` automatically.

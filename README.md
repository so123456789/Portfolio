# Souhayl Hersi — Portfolio Hub

Bilingual (English / French) static portfolio hub built with **Astro 5** and **TypeScript**, deployed to GitHub Pages.

- **Live URL:** https://so123456789.github.io/SouhaylHersi_Portfolio/
- **French Route:** https://so123456789.github.io/SouhaylHersi_Portfolio/fr/

## Project Structure

- `astro.config.mjs` — Static site configuration (`base`, `site`, `trailingSlash`, EN/FR i18n routing, and automatic custom-domain detection)
- `public/` — Static assets served verbatim (`images/image_SH.jpeg`, `Souhayl_Hersi_Resume.pdf`, `og-en.png`, `og-fr.png`, `favicon.svg`)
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

## Custom Domain (`souhaylhersi.is-a.dev`)

`astro.config.mjs` supports a one-switch custom domain without changing any source code: it checks `process.env.CUSTOM_DOMAIN` first, then `public/CNAME`, and automatically switches `site` to `https://<domain>` and `base` to `'/'`. When neither is present, it keeps the default GitHub Pages subpath (`https://so123456789.github.io/SouhaylHersi_Portfolio/`).

1. **Verify the live GitHub Pages site:** Merge PR #1 and confirm `https://so123456789.github.io/SouhaylHersi_Portfolio/` is live and reachable (required for `is-a-dev/register` PR review).
2. **Register the subdomain:** Open a PR in `is-a-dev/register` adding `domains/souhaylhersi.json` pointing to `so123456789.github.io`.
3. **Activate once merged:** Add a one-line `public/CNAME` file containing `souhaylhersi.is-a.dev`, push to `main`, and configure **Custom domain** + **Enforce HTTPS** in **Settings → Pages**.

To test the custom-domain build locally before adding `public/CNAME`:

```powershell
$env:CUSTOM_DOMAIN = "souhaylhersi.is-a.dev"
npm run build
Remove-Item Env:CUSTOM_DOMAIN
```

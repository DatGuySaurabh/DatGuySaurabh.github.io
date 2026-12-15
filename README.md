# Saurabh Bobade — Portfolio (`DatGuySaurabh.github.io`)

Personal portfolio for **Saurabh Bobade**, Project Engineer at C-DAC Pune specialising in Nextflow DSL2 workflows, adaptive molecular dynamics, clinical genomics, containerisation, and HPC cloud infrastructure.

## Stack & Structure

Zero-build, static web platform engineered for instantaneous deployment on GitHub Pages, Vercel, Netlify, or Cloudflare Pages:

- `index.html` — Semantic HTML5 document with OpenGraph metadata, JSON-LD `Person` schema, and anti-FOUC theme bootstrap.
- `styles.css` — Centralized CSS custom property design system implementing the **Noir** (dark) and **Paper White** (light) Monochrome + Red themes, `Space Grotesk` / `Inter` / `JetBrains Mono` typography, smooth theme transitions, `@starting-style` native `<dialog>` transitions, and `prefers-reduced-motion` accessibility safeguards.
- `app.js` — System-preference-aware theme manager (`localStorage` + `prefers-color-scheme`), interactive 3D DNA-to-SLURM canvas, 4-act scroll-scrubbed pipeline odyssey, interactive DAG stage explorer, real-time 60+ tool search, and `⌘K` command palette.
- `assets/` — Custom vector favicon, PNG app icons, and OpenGraph social cover (`og-cover.jpg`).
- `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `site.webmanifest` — Production deployment and SEO readiness files.

## Local Preview

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

Commit and push to the `main` branch of `DatGuySaurabh.github.io`:

```sh
git add .
git commit -m "feat: deploy redesigned computational biology portfolio"
git push cv main
```

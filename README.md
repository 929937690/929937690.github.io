# Yuntao Li — Personal Website (`https://929937690.github.io`)

Academic homepage built on Jekyll with a custom warm-alabaster & frosted-glass `studio` layout, self-hosted `Outfit` variable typography, live 3D autonomous-driving perception emblem, ambient ASCII ocean margin canvas, and BibTeX-driven publications powered by `jekyll-scholar`.

`_bibliography/publications.bib` and `files/CV_YuntaoLi.pdf` are synced automatically from `cv-yuntaoli/` in the private `929937690/personal` repository via GitHub Actions — edit canonical entries in `cv-yuntaoli/publications.bib`.

## Repository Structure

| Path | Role |
| :--- | :--- |
| `_config.yml`, `_config_docker.yml` | Site configuration, `collapse_settings` (initial News & Publications collapse limits), `paper_badges`, and 1-line `paper_summaries` |
| `_layouts/studio.html` | Main layout: warm alabaster palette (`#FAF8F4`) + persisted dark mode (`#141413`), translucent frosted-glass navbar with Spotlight search (`Ctrl K` / `⌘K`), custom navigation dart + articulated robot-hand cursors, rounded module boxes, and rotating horizon footer |
| `_layouts/bib_entry.html` | Structured publication entry template (inline venue & artifact badges, bold `Y. Li` + `*` co-first authors, 1-line paper summary, `PDF`/`DOI`/`Code` links, and inline BibTeX copy drawer) |
| `_plugins/scholar_extras.rb` | Ruby 3.4 compatibility patches for `bibtex-ruby` 4.4.7, `blind` double-anonymous entry filter, inline `%` comment stripper, stable tie-breaking sort, paper summary/badge filters, and Git-derived `site_last_updated` date filter |
| `_pages/` | `about.md` (`/`), `publications.html` (`/publications/`), `teaching.html` (`/teaching/`), `cv.md` (`/cv/`), and `404.md` (`/404.html`) |
| `assets/js/academic-glass.js` | Interactive glass navigation, seamless 3D autonomous-driving perception & `ProbStar` safe-corridor `<canvas>` viewport, top-right News/Publications collapse controls, Spotlight search index, cursor orbit/wave, and rotating footer landscapes |
| `assets/js/ascii-ocean.js` | Ambient ASCII humpback whale & ocean particle `<canvas>` swimming in the outer page margins |
| `assets/fonts/` | Self-hosted `Outfit` variable font (`outfit-latin.woff2`, `outfit-latin-ext.woff2`, SIL OFL 1.1) |
| `_bibliography/publications.bib` | Public bibliography synced from `cv-yuntaoli/publications.bib` (`blind` entries stripped) |
| `files/CV_YuntaoLi.pdf` | Public CV PDF synced from `cv-yuntaoli/main.pdf` |
| `files/papers/<bib-key>.pdf` | Local official paper PDFs automatically linked on matching publication entries |
| `images/` | Portrait (`profile.jpg`), custom SVG cursors (`images/cursors/`), rotating horizon backdrops (`images/footer/`), and favicons |

## Building Locally

Using the shared Ruby 3.4 launcher (`~/.local/bin/jekyll-env`, configured in `~/Documents/work/tools/envs/jekyll/`):

```bash
jekyll-env bundle config set --local path 'vendor/bundle'
jekyll-env bundle install
jekyll-env bundle exec jekyll serve --config _config.yml,_config_docker.yml --port 8104
```

## Automated Deployment & Double-Blind Filtering (`.github/workflows/deploy.yml`)

GitHub Actions builds and deploys the site on pushes to `main`, manual `workflow_dispatch`, and daily at `06:00 UTC`:

1. Sparse-checks out `cv-yuntaoli/` from `929937690/personal` via `secrets.PERSONAL_REPO_DEPLOY_KEY`.
2. Strips any `@entry` tagged with `blind` in `keywords` when writing `_bibliography/publications.bib`, recompiles `main.pdf` automatically if `main.tex`/`publications.bib` was pushed from Overleaf without rebuilding the PDF, and copies `main.pdf` (the public CV edition) to `files/CV_YuntaoLi.pdf`.
3. Builds with Ruby `3.4` (`JEKYLL_ENV=production bundle exec jekyll build`) and deploys `_site` to GitHub Pages (`https://929937690.github.io`).

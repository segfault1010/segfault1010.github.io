# Dharmendra R · Portfolio

Use Node.js 24 and run `npm ci` followed by `npm run dev` for development.

## Verify the static site

Run `npm run typecheck` and `npm run build`. Serve the generated site with
`python3 -m http.server 4173 --bind 127.0.0.1 --directory out`.
In a second terminal, run `CHROME_BIN=/usr/bin/chromium node test.mjs` or install
Chromium with `npx playwright install chromium` and run `node test.mjs`.

## Publishing

This directory is the site root. The workflow publishes the static export on
push to main or manual dispatch. Use GitHub Actions as the Pages publishing
source for segfault1010.github.io. Set the custom domain to dharmendra.me in
Pages settings. Check that DNS validation succeeds, wait for a matching
certificate, then enable Enforce HTTPS. Verify the GitHub URL ends at the
HTTPS custom domain and all four case study paths reload directly.

The original résumé in public/resume.pdf includes the public contact number.
Update project content in app/projects.ts and homepage content in app/home.tsx.

## Design previews

The original homepage is preserved at `/original/` for local comparison. Compare the editorial layout at `/studio/`
and the terminal layout at `/console/`. They use the same content, project
pages and contact details. Run `CHROME_BIN=/usr/bin/chromium node previews.test.mjs`
against the local server to check both preview routes.

The extra homepage concepts at `/orbit/`, `/silicon/` and `/arcade/` each
load a different Three.js model from app/models.ts. The matching WebP
files in public are still renders for clients without WebGL.

## Shell homepage

Visit `/` for the light and dark editorial design. The header theme
toggle persists across all four case studies under `/projects/`.
The portfolio terminal accepts `help`, `projects` (`ls`), `about` (`whoami`),
`contact`, `theme` and `clear`. It handles these commands in the browser.
Run `CHROME_BIN=/usr/bin/chromium node shell.test.mjs` against the local preview.

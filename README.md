# MASPIC
Professional personal portfolio of Masoud Vahidi. The website is bilingual (Persian and English) and hosted via Cloudflare Workers Static Assets.
## Build
Requires Node.js 20+. Run `npm run build` to copy `public/` to `dist/`. Cloudflare Workers Builds deploys the static assets using the existing configuration.
## Content
Edit `public/index.html` and `public/en/index.html` together. The public CV is based on the owner's June 2026 résumé and current CEO role; private contact details and other sensitive personal details are intentionally excluded. The supplied portrait is stored unchanged at `public/assets/portrait.webp`. The English dates represent approximate Gregorian equivalents of the Persian calendar periods. Local fonts are licensed under OFL; notices are alongside the font files.
Both pages intentionally remain noindex and robots.txt blocks crawling during design review. Enable indexing only when the owner approves content. No tracking, analytics or third-party scripts are used.

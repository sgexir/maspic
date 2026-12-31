# MASPIC

Personal portfolio and creative identity of Masoud Vahidi.

- Website: https://maspic.ir
- Repository: sgexir/maspic
- Hosting: Cloudflare Workers Static Assets
- Languages: Persian (/) and English (/en/)

## Build

Requires Node.js 20+. No third-party runtime dependencies.

```bash
npm run build
```

Copies `public/` into `dist/`. Cloudflare Workers Builds: `npm run build` then the existing static-assets deploy command. The package also provides `npm run deploy` using the Cloudflare CLI.

## Content

Edit `public/index.html` and `public/en/index.html` together to maintain translation parity. Shared styling and interaction live in `public/assets/style.css`, `theme.js` and `app.js`.
Project art is conceptual, not a screenshot; the hero is a generated abstract design asset, not a personal photograph. Local fonts are licensed under OFL; license notices are alongside the font files.

Career history, education, certifications, original photography and personal contact details must be supplied by the owner before publication. No contact submission is implemented. Both pages intentionally remain noindex and robots.txt blocks crawling during design review. Enable indexing only when the owner approves content.

The site uses no analytics or third-party scripts. Theme preference is stored locally. The Cloudflare custom domain configuration is managed separately.

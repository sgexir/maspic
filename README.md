# MASPIC

Personal portfolio and creative identity of Masoud Vahidi.

- Website: https://maspic.ir
- Hosting: Cloudflare Workers Static Assets
- Repository: sgexir/maspic
- Status: Initial infrastructure / placeholder

## Development

Requires Node.js 20+.

```bash
npm run build
```

Copies `public/` into `dist/`. The deployed placeholder intentionally has a `noindex` directive until the final website is ready.

## Cloudflare Workers Builds

- Build command: `npm run build`
- Deploy command: `npx cf deploy ./dist` (when Cloudflare CLI is available)
- Project: `maspic`

The initial website is static and needs neither a database nor object storage. Avoid inserting invented credentials, resume facts, work history, or images.

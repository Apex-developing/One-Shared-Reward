# Deployment Guide — Cloudflare Workers Static Assets

## Hosting Architecture

`reward-economy-landing` builds to pure static HTML, CSS, JS, fonts, and SVG assets under `dist/` (`output: 'static'` in `astro.config.mjs`). No SSR runtime, database, or always-on backend is required.

## Configuration Files

- `wrangler.jsonc` — Configures Cloudflare Workers Static Assets (`directory: "./dist"`).
- `public/_headers` — Configures HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- `.github/workflows/ci.yml` — Runs `npm run check`, `npm run lint`, `npm run format:check`, `npm test`, and `npm run build` on pull requests and pushes.

## Environment Separation

- **Preview environments**: Deploy pull request builds via Wrangler preview/branch URLs without modifying production DNS.
- **Production environment**: Deploy strictly from `main` after CI checks pass. Do not store private keys or secrets in frontend environment variables.
- **Canonical URL**: Update `site` in `astro.config.mjs` and `canonicalBase` in `src/content/site.ts` once the final production domain is attached.

## Manual Deployment Commands

```bash
# 1. Validate and build
npm run check
npm run lint
npm test
npm run build

# 2. Preview locally with Wrangler (requires Wrangler CLI & Cloudflare auth)
npx wrangler dev

# 3. Deploy static assets to Cloudflare
npx wrangler deploy
```

## Rollback Procedure

1. Identify the last known-good Git tag or commit on `main`.
2. Check out that tag (or revert the regression commit on `main`) and re-run `npm run check && npm test && npm run build`.
3. Re-deploy `dist/` via `npx wrangler deploy` or Cloudflare Dashboard deployment rollback.

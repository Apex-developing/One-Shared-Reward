# Known Issues & Pre-Launch Placeholders

Items listed below are intentional launch-readiness placeholders or external-environment steps documented in the project specification:

1. **Placeholder Game Previews & Platform Names**: `src/content/platforms.ts` and `public/games/placeholder-*.svg` currently use clearly labeled placeholder titles and SVG preview art until actual game screenshots and finalized platform names are supplied (Task P6-010).
2. **Domain & Canonical URL**: `astro.config.mjs` (`site`) and `src/content/site.ts` (`canonicalBase`) use `https://reward-economy-platform.example` pending final domain selection (Task P12-003).
3. **Community & Legal Links**: `SiteFooter.astro` includes an explicit placeholder notice for official Telegram community, contact email, and jurisdiction legal links until Phase 0 compliance review completes.
4. **Cloudflare Production Deployment & Live Analytics**: Live Cloudflare Workers deployment, DNS/HTTPS verification, Cloudflare Web Analytics snippet verification, and real-device cross-browser/Lighthouse runs require an active Cloudflare account and live browser environment outside the local offline workspace.

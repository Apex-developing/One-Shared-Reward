# Reward Economy Landing (`reward-economy-landing`)

Investor- and partner-facing static landing page for **Reward Economy Platform** — an advertising-funded multi-game ecosystem where participating games contribute to a shared Reward Pool and seasonal rewards.

## Key Principles

- **Static-first, serverless**: Built with Astro static output for Cloudflare Workers Static Assets. No backend, database, wallet connection, or live token price feeds.
- **100% Procedural 3D at launch**: All Three.js geometry is generated procedurally in project-owned TypeScript modules (no GLB/GLTF/Blender assets).
- **Accessible without WebGL**: Full semantic HTML content, keyboard navigation, reduced-motion support, and static visual fallback.
- **Data-driven content**: Platforms, games, tokenomics parameters, roadmap milestones, and FAQ items live in centralized TypeScript modules under `src/content/`.

## Tech Stack

- **Framework**: Astro
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Engine**: Three.js (dynamically loaded client-side)
- **Animation**: GSAP (Master timeline + restrained transitions)
- **Testing**: Vitest
- **Hosting target**: Cloudflare Workers Static Assets

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run type checks, lint, tests, and production build
npm run check
npm run lint
npm test
npm run build
```

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System design, 3D architecture, and data model
- [DEVELOPMENT.md](./DEVELOPMENT.md) — Local workflow, Git conventions, and testing
- [DOC/](./DOC/) — Product white paper, technical specification, and implementation execution plan

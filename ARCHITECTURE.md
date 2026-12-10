# Architecture — Reward Economy Landing

## Overview

`reward-economy-landing` is a statically generated Astro site with a single dynamically loaded Three.js ecosystem visualization in the Hero section.

```
src/
├── components/
│   ├── 3d/
│   │   ├── Core/          # SceneManager, CameraController, Lighting, Materials
│   │   ├── Geometry/      # Procedural HexGeometry, BeveledHexGeometry, RingGeometry, FlowGeometry
│   │   ├── Objects/       # PlatformHex, RewardHub, HexCoin, EnergyPath, ParticleField
│   │   ├── Animations/    # EcosystemStateMachine, EcosystemTimeline
│   │   ├── Systems/       # InteractionManager, ResponsiveScene
│   │   └── EcosystemScene.ts
│   ├── layout/            # SiteHeader, SiteFooter
│   ├── sections/          # Hero, GamingEcosystem, HowItWorks, EconomicLoop, RewardEngine,
│   │                      # RevenueWaterfall, Tokenomics, Transparency, Roadmap, FAQ, FinalCTA
│   └── ui/                # Button, Container, Section, Card, Icon, StatusBadge
├── content/               # Typed data modules (platforms, tokenomics, roadmap, faq, steps)
├── layouts/               # BaseLayout with SEO, OG metadata, fonts, skip-link
├── lib/                   # Shared utilities (revenue calculation, breakpoints, reduced-motion)
├── pages/                 # index.astro, robots.txt.ts
├── styles/                # global.css with design tokens and Tailwind @theme
└── types/                 # Shared TypeScript interfaces
```

## 3D Scene Architecture

- **100% Procedural Geometry**: All meshes use `THREE.Shape`, `THREE.ExtrudeGeometry`, `THREE.TubeGeometry`, `THREE.CatmullRomCurve3`, and `THREE.BufferGeometry`.
- **Single Primary Scene**: One WebGLRenderer instance in the Hero section, dynamically imported client-side (`import('@/components/3d/EcosystemScene')`) so SSR/SSG never touches `window` or `document`.
- **Lifecycle & Performance**:
  - `IntersectionObserver` pauses rendering when the scene scrolls out of view.
  - `visibilitychange` pauses rendering when the browser tab is hidden.
  - `prefers-reduced-motion` disables ambient animations and presents a clear static state.
  - WebGL unavailability or context loss triggers an accessible static SVG/HTML diagram fallback.
  - Shared geometries/materials are tracked and disposed cleanly on `destroy()`.

## Economic Model Single Source of Truth

All percentages (`10%` Platform Fee, `15%` Operating Reserve, `75%` Reward Pool, `95%` Contribution Rewards, `5%` Lucky Rewards: `2.5% / 1.5% / 1%`, `$0.01` accounting reference price) live in `src/content/tokenomics.ts` and power both static copy and the illustrative Revenue Calculator via `src/lib/revenue.ts`.

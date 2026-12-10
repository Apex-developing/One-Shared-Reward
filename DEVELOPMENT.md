# Development Guide

## Prerequisites

- Node.js 22+ (tested on Node v24)
- npm 10+

## Available Scripts

| Script                 | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start local Astro dev server                 |
| `npm run build`        | Build production static bundle into `dist/`  |
| `npm run preview`      | Preview the built `dist/` bundle locally     |
| `npm run check`        | Run `astro check` and `tsc --noEmit`         |
| `npm run lint`         | Run ESLint across Astro and TypeScript files |
| `npm run format`       | Format codebase with Prettier                |
| `npm run format:check` | Verify Prettier formatting without writing   |
| `npm test`             | Run Vitest unit tests                        |

## Git Workflow & Branch Conventions

- `main`: Production-ready branch; deployments and release tags happen from `main`.
- `develop`: Integration branch for completed features.
- `feature/<topic>`: Focused feature branches (e.g., `feature/procedural-hex-geometry`).
- `fix/<topic>`: Bug fix branches.

### Commit Guidelines

- Keep commits small, focused, and buildable.
- Run `npm run check`, `npm run lint`, `npm test`, and `npm run build` before committing.
- Never commit `node_modules/`, `dist/`, `.astro/`, or environment secrets.

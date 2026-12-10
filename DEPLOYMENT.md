# Deployment Guide — GitHub Pages

This Astro project builds a static site into `dist/` and deploys it to GitHub Pages with GitHub Actions.

## Automatic deployment

- `.github/workflows/ci.yml` validates changes on pushes and pull requests.
- `.github/workflows/deploy-pages.yml` builds and deploys the site on every push to `main`, or when started manually from the Actions tab.
- The workflow uses the GitHub Pages artifact deployment flow and configures Astro's site origin and base path for the repository URL.

After creating the GitHub repository, push this project to its `main` branch. In the repository settings, open **Pages** and set **Build and deployment** to **GitHub Actions**. The first successful workflow run publishes the site at:

`https://apex-developing.github.io/One-Shared-Reward/`

## Manual local build

```bash
npm ci
npm run build
```

The generated site is in `dist/`.

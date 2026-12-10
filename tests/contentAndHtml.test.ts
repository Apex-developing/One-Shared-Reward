import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FAQ_ITEMS } from '@/content/faq';
import { GAMING_PLATFORMS } from '@/content/platforms';
import { ROADMAP_MILESTONES } from '@/content/roadmap';
import { NAV_LINKS } from '@/content/site';
import type { GamingPlatform } from '@/types/content';

const ROOT = resolve(import.meta.dirname, '..');

describe('Content Model Edge Cases', () => {
  it('supports single-game, multi-game, and empty-game platform shapes', () => {
    const emptyPlatform: GamingPlatform = {
      id: 'empty',
      name: 'Empty Platform',
      description: 'Planned platform',
      status: 'planned',
      accent: 'primary',
      games: [],
    };
    const singleGamePlatform: GamingPlatform = {
      ...emptyPlatform,
      id: 'single',
      games: [GAMING_PLATFORMS[0]!.games[0]!],
    };

    expect(emptyPlatform.games).toHaveLength(0);
    expect(singleGamePlatform.games).toHaveLength(1);
    expect(GAMING_PLATFORMS.length).toBeGreaterThanOrEqual(3);
  });

  it('ensures every game image path exists under public/ and FAQ/Roadmap are populated', () => {
    for (const platform of GAMING_PLATFORMS) {
      for (const game of platform.games) {
        const assetPath = resolve(ROOT, 'public', game.image.replace(/^\//, ''));
        expect(existsSync(assetPath)).toBe(true);
      }
    }
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(9);
    expect(ROADMAP_MILESTONES.length).toBeGreaterThanOrEqual(5);
  });
});

describe('Production Build Output Verification', () => {
  const distHtmlPath = resolve(ROOT, 'dist/index.html');
  const robotsPath = resolve(ROOT, 'dist/robots.txt');
  const sitemapPath = resolve(ROOT, 'dist/sitemap-index.xml');
  const headersPath = resolve(ROOT, 'dist/_headers');

  it('generates index.html, robots.txt, sitemap-index.xml, and _headers', () => {
    expect(existsSync(distHtmlPath)).toBe(true);
    expect(existsSync(robotsPath)).toBe(true);
    expect(existsSync(sitemapPath)).toBe(true);
    expect(existsSync(headersPath)).toBe(true);
  });

  it('includes all sections, nav targets, SEO metadata, and strict CSP-safe external scripts', () => {
    const html = readFileSync(distHtmlPath, 'utf-8');

    // Every navigation anchor target exists
    for (const link of NAV_LINKS) {
      const targetId = link.href.replace('#', '');
      expect(html).toContain(`id="${targetId}"`);
    }

    // Core sections & disclosures
    expect(html).toContain('id="top"');
    expect(html).toContain('id="ecosystem"');
    expect(html).toContain('id="how-it-works"');
    expect(html).toContain('id="economic-loop"');
    expect(html).toContain('id="revenue-waterfall"');
    expect(html).toContain('id="reward-engine"');
    expect(html).toContain('id="tokenomics"');
    expect(html).toContain('id="transparency"');
    expect(html).toContain('id="roadmap"');
    expect(html).toContain('id="faq"');

    // SEO metadata
    expect(html).toContain('property="og:title"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('rel="canonical"');

    // Zero inline executable module scripts (all external /_astro/*.js for strict CSP)
    expect(html).not.toMatch(/<script\s+type="module"\s*>/);
  });
});

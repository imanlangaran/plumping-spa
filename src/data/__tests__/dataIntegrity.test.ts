import { describe, expect, it } from 'vitest';
import { siteConfig } from '../../config/site';
import { services } from '../services';
import { areas } from '../areas';
import { reviews } from '../reviews';
import { stats } from '../stats';
import { processSteps } from '../processSteps';

const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FARSI_RE = /[\u0600-\u06FF]/;

describe('T-01: Farsi Domain Data Integrity & Placeholder Hygiene', () => {
  it('uses unique ASCII kebab-case slugs for all services and areas', () => {
    const serviceSlugs = services.map((s) => s.slug);
    expect(new Set(serviceSlugs).size).toBe(serviceSlugs.length);
    for (const slug of serviceSlugs) {
      expect(slug).toMatch(KEBAB_CASE_RE);
    }

    const areaSlugs = areas.map((a) => a.slug);
    expect(new Set(areaSlugs).size).toBe(areaSlugs.length);
    for (const slug of areaSlugs) {
      expect(slug).toMatch(KEBAB_CASE_RE);
    }
  });

  it('resolves all area featuredServiceSlugs and review serviceSlug references', () => {
    const validServiceSlugs = new Set(services.map((s) => s.slug));

    for (const area of areas) {
      expect(area.featuredServiceSlugs.length).toBeGreaterThan(0);
      for (const slug of area.featuredServiceSlugs) {
        expect(validServiceSlugs.has(slug)).toBe(true);
      }
    }

    for (const review of reviews) {
      expect(validServiceSlugs.has(review.serviceSlug)).toBe(true);
      expect(review.isPlaceholder).toBe(true);
    }
  });

  it('provides Farsi copy and safe placeholder markers on siteConfig', () => {
    expect(siteConfig.isPlaceholder).toBe(true);
    expect(siteConfig.phoneDisplay).toContain('555-01');
    expect(siteConfig.phoneHref).toBe('tel:+15035550148');
    expect(siteConfig.email).toMatch(/\.example$/);
    expect(siteConfig.businessName).toMatch(FARSI_RE);
    expect(siteConfig.tagline).toMatch(FARSI_RE);

    for (const stat of stats) {
      expect(stat.label).toMatch(FARSI_RE);
    }
    for (const step of processSteps) {
      expect(step.title).toMatch(FARSI_RE);
      expect(step.description).toMatch(FARSI_RE);
    }
  });
});

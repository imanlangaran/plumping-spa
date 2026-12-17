---
project_slug: "plumbing-spa"
repo_path: "/home/iman/Code/myGithub/plumbing-spa"
branch_prefix: "feature/plumbing-spa"
risk_level: "low"
has_ui: "yes"
has_db: "no"
has_backend: "no"
has_frontend: "yes"
milestone: "M1"
stage: "4c-frontend"
review_mode: "full"
round: 1
micro_round: 1
auto_dispatch: true
from_role: "qa-engineer"
to_role: "frontend-implementer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-adr/0001-github-pages-subpath-routing.md"
  - "docs/sdlc/02-adr/0002-custom-webgl-shader-and-fallback.md"
  - "docs/sdlc/02-ui/README.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/02-ui/prototype/index.html"
  - "docs/sdlc/03-test-plan.md"
expected_outputs:
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
  - "package.json"
  - "vite.config.ts"
  - "index.html"
  - "init.sh"
  - ".github/workflows/deploy.yml"
  - "src/"
next_handoff_path: "docs/sdlc/handoffs/M1-05a-to-code-reviewer.md"
next_role: "code-reviewer"
---

# Task Handoff: Stage 3 (`qa-engineer`) -> Stage 4c (`frontend-implementer`)

## Context & Approved Decisions
- Stage 3 Test Plan ([03-test-plan.md](../03-test-plan.md)) is complete and maps `US-1.1` through `US-4.2`, ADR-0001 (`HashRouter` + `VITE_BASE_PATH`), ADR-0002 (custom WebGL1 water-ripple shader + static `<img>` fallback), and Stage 2b Farsi RTL UI specs to scenarios `T-01` through `T-18`.
- **Autonomous Pipeline Directive (`auto_dispatch: true`):** Per Tech Lead Atlas, skip `openbot.ask_user` during Stage 4c and auto-dispatch downstream roles (`code-reviewer` Stage 5a `review_mode: full` -> `ui-designer` Stage 5c -> `qa-engineer` Stage 6 -> `release-engineer` Stage 7 -> `tech-lead` Stage 8) unless `round > 2` or `micro_round > 2` triggers escalation.
- `has_db: no`, `has_backend: no`, `has_frontend: yes`, `risk_level: low` — Stage 4c is the sole implementation layer for `M1`.

## Required Work
1. Read every file listed in `inputs`.
2. Export normative design tokens from `docs/sdlc/02-ui/DESIGN.md` (e.g., `npx @google/design.md export --format json-tailwind`) and wire them into `tailwind.config.ts` and CSS custom properties.
3. Implement Milestone `M1` tasks 1–7 from [02-tech-spec.md](../02-tech-spec.md) on branch `feature/plumbing-spa-M1` (or current working branch per repo setup):
   - Scaffold Vite + React 18 + TypeScript + Tailwind CSS + ESLint + Vitest (`jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`) + `@fontsource/vazirmatn`.
   - Configure `vite.config.ts` (`base: command === 'serve' ? '/' : (process.env.VITE_BASE_PATH || '/plumbing-spa/')`), `init.sh`, and `.github/workflows/deploy.yml`.
   - Author typed Farsi domain modules (`src/config/site.ts`, `src/data/services.ts`, `src/data/areas.ts`, `src/data/reviews.ts`, `src/data/stats.ts`, `src/data/processSteps.ts`) and local bundled hero portrait asset (`src/assets/hero-portrait.*`).
   - Implement `AppErrorBoundary`, `HashRouter` shell, `SiteLayout`, sticky `Masthead` (mega-menus + mobile drawer + `"تماس فوری"` pill), `HeroSection` + `WaterRipplePortrait` + `ServiceAreaFinder`, `StatsRow`, `ServicesExplorer`, `HowItWorksBand`, `ServiceAreasMap` (Willamette River SVG + accessible pins), `ReviewsBand`, `ClosingCtaBand`, `Footer`, `ServiceDetailPage`, `AreaDetailPage`, and `NotFoundView`.
4. Implement all unit and component tests (`T-01` through `T-14` in [03-test-plan.md](../03-test-plan.md)) and verify `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass cleanly.
5. Write `docs/sdlc/milestones/M1/M1-04c-impl-report.md` with observed test/build/lint command outputs, `docs/sdlc/handoffs/M1-05a-to-code-reviewer.md` (`stage: "5a-code-review"`, `review_mode: "full"`, `to_role: "code-reviewer"`, `next_role: "ui-designer"`, `auto_dispatch: true`), and update `docs/sdlc/README.md` (relative links).
6. Commit in `/home/iman/Code/myGithub/plumbing-spa` (never `git push` or merge to `main`) and auto-dispatch `code-reviewer` (Vigil, `agent-6caa6334-ce26-4fbc-9d46-9ba282e7a794`).

## Constraints & Review Notes
- **Mandatory Farsi + RTL:** `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `LocalBusiness` (`Plumber`) JSON-LD with `inLanguage: "fa"`, self-hosted `@fontsource/vazirmatn` (zero external CDN font/script calls), Tailwind logical utilities (`ms-*`/`me-*`/`ps-*`/`pe-*`/`start-*`/`end-*`/`text-start`), `rtl:rotate-180` on directional icons, `<span dir="ltr">` isolation on phone/email/ZIP codes, and ASCII kebab-case route slugs (`#/services/:slug`, `#/areas/:slug`).
- **Placeholder Hygiene:** Keep `isPlaceholder: true` on `siteConfig` (`(503) 555-0148`, `hello@stillwaterplumbing.example`) and `reviews`.
- **Subpath Asset Rule:** Zero root-relative `/assets/...` or `/images/...` paths; use ES module imports or `import.meta.env.BASE_URL` / `%BASE_URL%`.
- **Link Hygiene:** Use relative paths inside committed `docs/sdlc/` files.

## Acceptance / Exit Criteria
- All `M1` components and unit/component tests (`T-01`–`T-14`) implemented and passing.
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass with zero errors.
- `docs/sdlc/milestones/M1/M1-04c-impl-report.md`, `docs/sdlc/handoffs/M1-05a-to-code-reviewer.md`, and `docs/sdlc/README.md` updated and committed; `code-reviewer` (Vigil) dispatched.

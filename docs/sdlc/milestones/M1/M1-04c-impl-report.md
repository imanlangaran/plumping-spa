# Stage 4c Implementation Report — `plumbing-spa` (`M1`)

- **Milestone:** `M1`
- **Branch:** `feature/plumbing-spa-M1`
- **Role:** `frontend-implementer` (Prism)
- **Related Specs:**
  - [Tech Spec](../../02-tech-spec.md)
  - [Design System](../../02-ui/DESIGN.md)
  - [UI Spec](../../02-ui/README.md)
  - [Test Plan](../../03-test-plan.md)

## 1. Summary of Implemented Deliverables

- **Project & Subpath Config:**
  - [package.json](../../../package.json), [tsconfig.json](../../../tsconfig.json), [vite.config.ts](../../../vite.config.ts), [vitest.config.ts](../../../vitest.config.ts), [tailwind.config.ts](../../../tailwind.config.ts), [postcss.config.js](../../../postcss.config.js), [eslint.config.js](../../../eslint.config.js)
  - [index.html](../../../index.html) (`<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `LocalBusiness` / `Plumber` JSON-LD with `inLanguage: "fa"`, `%BASE_URL%favicon.svg`, zero external CDN font/script calls)
  - [public/favicon.svg](../../../public/favicon.svg), [init.sh](../../../init.sh), [.github/workflows/deploy.yml](../../../.github/workflows/deploy.yml)
- **Typed Farsi Domain Data & Assets:**
  - [src/config/site.ts](../../../src/config/site.ts) (`isPlaceholder: true`, `(503) 555-0148`, `hello@stillwaterplumbing.example`)
  - [src/data/services.ts](../../../src/data/services.ts), [src/data/areas.ts](../../../src/data/areas.ts), [src/data/reviews.ts](../../../src/data/reviews.ts) (`isPlaceholder: true`), [src/data/stats.ts](../../../src/data/stats.ts), [src/data/processSteps.ts](../../../src/data/processSteps.ts)
  - [src/assets/hero-portrait.svg](../../../src/assets/hero-portrait.svg) (local bundled portrait asset)
  - [src/utils/telemetry.ts](../../../src/utils/telemetry.ts) (non-PII dev/test diagnostic helper)
- **Layout, Routing & Error Boundary:**
  - [src/App.tsx](../../../src/App.tsx) (`HashRouter` with `/`, `/services/:slug`, `/areas/:slug`, `*`)
  - [src/main.tsx](../../../src/main.tsx) (self-hosted `@fontsource/vazirmatn` weights `400`–`800`)
  - [src/components/common/AppErrorBoundary.tsx](../../../src/components/common/AppErrorBoundary.tsx)
  - [src/components/layout/SiteLayout.tsx](../../../src/components/layout/SiteLayout.tsx), [src/components/layout/Masthead.tsx](../../../src/components/layout/Masthead.tsx), [src/components/layout/Footer.tsx](../../../src/components/layout/Footer.tsx)
  - [src/hooks/useDocumentTitle.ts](../../../src/hooks/useDocumentTitle.ts)
- **Home Bands & Detail Pages:**
  - [src/components/home/HeroSection.tsx](../../../src/components/home/HeroSection.tsx), [src/components/home/WaterRipplePortrait.tsx](../../../src/components/home/WaterRipplePortrait.tsx), [src/components/home/ServiceAreaFinder.tsx](../../../src/components/home/ServiceAreaFinder.tsx)
  - [src/components/home/StatsRow.tsx](../../../src/components/home/StatsRow.tsx), [src/components/home/ServicesExplorer.tsx](../../../src/components/home/ServicesExplorer.tsx), [src/components/home/HowItWorksBand.tsx](../../../src/components/home/HowItWorksBand.tsx), [src/components/home/ServiceAreasMap.tsx](../../../src/components/home/ServiceAreasMap.tsx), [src/components/home/ReviewsBand.tsx](../../../src/components/home/ReviewsBand.tsx), [src/components/home/ClosingCtaBand.tsx](../../../src/components/home/ClosingCtaBand.tsx)
  - [src/pages/HomePage.tsx](../../../src/pages/HomePage.tsx), [src/pages/ServiceDetailPage.tsx](../../../src/pages/ServiceDetailPage.tsx), [src/pages/AreaDetailPage.tsx](../../../src/pages/AreaDetailPage.tsx), [src/pages/NotFoundView.tsx](../../../src/pages/NotFoundView.tsx)

## 2. `DESIGN.md` & RTL Fidelity Notes

- **Palette & Tokens:** Exact `DESIGN.md` hex tokens wired into `tailwind.config.ts` and `src/index.css` (`#163C36` primary, `#0F2925` primary-deep, `#F2B63D` accent, `#F7F9F8` surface, `#102622` on-surface).
- **RTL & Bidi Discipline:** Logical Tailwind utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `text-start`) used throughout `src/` with zero physical `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-` utility classes. Phone numbers, emails, and ZIP codes are isolated in `<span className="bidi-ltr" dir="ltr">`. Directional icons apply `rtl:rotate-180`.
- **Stage 4b API Wiring:** `N/A` (`has_backend: no`, `has_db: no`).

## 3. UI State & Fallback Matrix

| Component | Loading / Populated | Empty / Validation | Error / Fallback |
|---|---|---|---|
| `WaterRipplePortrait` | Baseline `<img>` + WebGL1 `<canvas>` pointer ripple | `N/A` | Null WebGL, `webglcontextlost`, or `prefers-reduced-motion: reduce` omits/unmounts `<canvas>` cleanly |
| `ServiceAreaFinder` | Service + Area `<select>` controls | Empty submit focuses first `<select>` and announces Farsi hint in `role="status"` | `N/A` (client-side routing) |
| `ServicesExplorer` | Category `tablist` + filtered service cards | All 6 services in `'all'`; filtered subsets per category | `N/A` |
| `HowItWorksBand` | 4 Farsi steps + scroll progress bar | `N/A` | `prefers-reduced-motion: reduce` locks progress to `100%` static |
| `ServiceDetailPage` / `AreaDetailPage` | Full Farsi details + `?area=` banner + `tel:`/`mailto:` CTAs | `N/A` | Unknown slug renders `NotFoundView` with home link and `"تماس فوری"` |
| `AppErrorBoundary` | Renders children normally | `N/A` | Catches render errors, emits non-PII telemetry, renders Farsi reload + `"تماس فوری"` card |

## 4. Verification Results (Observed After Final Edit)

| Check | Command | Outcome |
|---|---|---|
| TypeScript strict check | `npm run typecheck` | Pass (`0` errors) |
| ESLint (`typescript-eslint`, `react-hooks`, `jsx-a11y`) | `npm run lint` | Pass (`0` errors, `0` warnings) |
| Unit & Component Tests (`T-01`–`T-14` + Stage 5a `[M1]` regressions) | `npm test` | Pass (`9` test files, `20` tests passed) |
| Production Subpath Build | `npm run build` | Pass (`dist/index.html` `2.71 kB`, CSS `28.93 kB`, JS `238.62 kB` / gzip `73.41 kB`; all assets prefixed `/plumbing-spa/`) |
| Physical RTL class grep | `rg -n '\b(ml\|mr\|pl\|pr\|left\|right)-[0-9]' src/` | Pass (`NO_PHYSICAL_RTL_CLASSES`) |

## 5. Stage 5a Fix Round 1 (`M1-fix-r1`) Resolutions

- **`[M1]` (`src/components/home/WaterRipplePortrait.tsx`):** Removed `u_time` from `FRAGMENT_SHADER_SOURCE` and packed normalized `[0.001, 0.999]` ripple age in `u_ripples` so `mediump float` never overflows on mobile GPUs after `65.5s`. Added `texUploadedRef` gating so `drawArrays` never runs before `texImage2D` succeeds, decoupled texture upload from shader compilation, and emitted `webgl_texture_error` / `webgl_shader_error` telemetry on failures (`[m4]`). Added 2 regression tests in `WaterRipplePortrait.test.tsx`.
- **`[M2]` (`src/components/layout/Masthead.tsx`):** Replaced `shrink-0` with `min-w-0` on the brand `<Link>` so `<span className="truncate">` shrinks cleanly at `320px` without pushing or clipping `"تماس فوری"` or the mobile drawer toggle.
- **`[m1]`–`[m3]`, `[n1]`:** Honored `prefers-reduced-motion` + unmount timer cleanup in `handleHowItWorksClick`, adjusted adjacent SVG map pin spacing (`src/data/areas.ts`), standardized RTL directional arrows (`ArrowLeft`/`ArrowRight` + `rtl:rotate-180`), and aligned detail page containers to `max-w-[1200px]`.

# Stage 6 QA & E2E Report — `plumbing-spa` (`M1`)

- **Milestone:** `M1`
- **Branch / Commit Verified:** `feature/plumbing-spa-M1` (`a7e0b00`)
- **QA Engineer:** Quinn (`qa-engineer`)
- **`qa_verdict`:** `pass`
- **Related Docs:**
  - [PRD](../../01-prd.md)
  - [Tech Spec](../../02-tech-spec.md)
  - [Test Plan](../../03-test-plan.md)
  - [Stage 4c Implementation Report](./M1-04c-impl-report.md)
  - [Stage 5a Code Review](./05-code-review.md)
  - [Stage 5c UI & Accessibility Review](./05-ui-review.md)

---

## 1. Executed Command Summary (Observed After `a7e0b00`)

| Check | Command | Observed Result |
|---|---|---|
| TypeScript strict check | `npm run typecheck` (`tsc --noEmit`) | **Pass** (`0` errors) |
| ESLint (`typescript-eslint`, `react-hooks`, `jsx-a11y`) | `npm run lint` (`eslint .`) | **Pass** (`0` errors, `0` warnings) |
| Unit & Component Suite (`T-01`–`T-14` + `[M1]` regressions) | `npm test` (`vitest run`) | **Pass** (`9` test files, `20` tests passed in `6.70s`) |
| Production Subpath Build | `npm run build` (`vite build`) | **Pass** (`dist/index.html` `2.71 kB`, CSS `28.93 kB` / gzip `5.73 kB`, JS `238.62 kB` / gzip `73.41 kB`; built in `5.71s`) |
| Physical RTL Class Audit | `grep -rnE '\b(ml\|mr\|pl\|pr\|left\|right)-[0-9]' src/` | **Pass** (`NONE` — 0 physical directional spacing/offset classes) |
| External CDN Audit | `grep -rnE 'https?://(fonts\|cdn\|unpkg\|jsdelivr)' dist/` | **Pass** (`NONE` — self-hosted `@fontsource/vazirmatn`) |
| Root-Relative Asset Audit | `grep -rnE '["'\'']/(assets\|images\|favicon)' dist/index.html` | **Pass** (`NONE` — all assets prefixed `/plumbing-spa/`) |
| Subpath HTTP Preview (`T-16`) | `npx vite preview --base /plumbing-spa/ --port 4174` + `curl` | **Pass** (`HTTP 200` on `/plumbing-spa/`, `favicon.svg`, `index-D97U6Zix.js`, `index-BOJmO5ll.css`) |
| Browser Responsive & RTL E2E (`T-17`, `T-18`) | `openbot_browser` at `320px`, `390px`, `768px`, `1280px` + `reducedMotion: true` + deep links | **Pass** (`0px` overflow at all 4 widths, `10` loaded `Vazirmatn` fonts, `44px` mobile targets, `dir="ltr"` spans, `reducedMotion` disables `<canvas>` and locks `#how-it-works` to `data-reduced-motion="true"`) |

---

## 2. Scenario Matrix Verification (`T-01`–`T-18`)

| ID | Level | Scope | Result | Evidence |
|---|---|---|---|---|
| `T-01` | Unit | Domain data integrity, ASCII kebab-case slugs, Farsi copy, `isPlaceholder: true` | **Pass** | `src/data/__tests__/dataIntegrity.test.ts` (3/3 passed) |
| `T-02`–`T-04` | Component | `Masthead` sticky `tel:` pill, mega-menu `Escape`/click-outside/nav, mobile drawer | **Pass** | `src/components/layout/__tests__/Masthead.test.tsx` (3/3 passed) |
| `T-05`–`T-07` | Component | `WaterRipplePortrait` null WebGL fallback, `webglcontextlost`, `prefers-reduced-motion` + `[M1]` regressions | **Pass** | `src/components/home/__tests__/WaterRipplePortrait.test.tsx` (5/5 passed) |
| `T-08`–`T-09` | Component | `ServiceAreaFinder` service+area, area-only, empty `role="status"` hint | **Pass** | `src/components/home/__tests__/ServiceAreaFinder.test.tsx` (2/2 passed) |
| `T-10` | Component | `ServicesExplorer` category filter tabs & card links | **Pass** | `src/components/home/__tests__/ServicesExplorer.test.tsx` (1/1 passed) |
| `T-11` | Component | `ServiceAreasMap` decorative SVG `aria-hidden` & accessible pins/list | **Pass** | `src/components/home/__tests__/ServiceAreasMap.test.tsx` (1/1 passed) |
| `T-12` | Component | `HowItWorksBand` static `100%` state under `prefers-reduced-motion: reduce` | **Pass** | `src/components/home/__tests__/HowItWorksBand.test.tsx` (1/1 passed) |
| `T-13` | Component | `ServiceDetailPage` (`?area=`), `AreaDetailPage`, unknown-slug `NotFoundView` | **Pass** | `src/pages/__tests__/DetailRoutes.test.tsx` (3/3 passed) |
| `T-14` | Component | `AppErrorBoundary` Farsi fallback & non-PII telemetry | **Pass** | `src/components/common/__tests__/AppErrorBoundary.test.tsx` (1/1 passed) |
| `T-15` | Build / Static | `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `Plumber` JSON-LD `inLanguage="fa"`, 0 CDN/physical classes | **Pass** | Verified in `dist/index.html` and `src/` grep |
| `T-16` | E2E / Subpath | `vite preview --base /plumbing-spa/` serving `/plumbing-spa/` & deep links (`#/services/emergency-leak?area=hawthorne-se`, `#/areas/pearl-nw`, `#/services/bad-slug`) | **Pass** | `curl` `HTTP 200` + `openbot_browser` navigation |
| `T-17` | E2E / Browser | `0px` horizontal overflow (`scrollWidth <= innerWidth`) across `320px` (`305 <= 320`), `390px` (`375 <= 390`), `768px` (`753 <= 768`), `1280px` (`1265 <= 1280`); `44px` tap targets; `14` `dir="ltr"` spans | **Pass** | `openbot_browser.evaluate` across 4 viewports |
| `T-18` | E2E / Browser | `reducedMotion: true` omits `<canvas>` (`hasCanvasInReducedMotion: false`) & sets `#how-it-works` `data-reduced-motion="true"`; skip link & semantic controls verified | **Pass** | `openbot_browser.set_environment` + `evaluate` |

---

## 3. Non-Blocking Observations & Out-of-Scope Notes

- **Live GitHub Pages CDN:** Not runnable locally until `main` is pushed/merged to GitHub; verified locally via `vite preview --base /plumbing-spa/`.
- **Non-blocking Stage 5a/5c carry-forward items (post-M1 polish):**
  - `[m5]` (`package.json`): `npm audit --omit=dev` advisories on `react-router-dom@^6.28.0` (non-blocking for static `HashRouter` SPA; consider post-M1 upgrade to `^7.18.8`).
  - Stage 5c UI polish notes: `[m1]` `4px` vertical overlap on 2 SVG map pin pairs at `320px` (`390px+` has `0` overlap; synchronized card list sits below), `[m2]` decorative star color on white review cards, `[n1]` footer quick-link tap height.

---

## 4. Verdict & Next Step

- **`qa_verdict`: `pass`** (`0` Blocker/Critical/Major defects; all `T-01`–`T-18` passed).
- **Next Stage:** Route via [M1-07-to-release-engineer.md](../../handoffs/M1-07-to-release-engineer.md) to `release-engineer` (Beacon) for Stage 7 Release Runbook & Rollout (`auto_dispatch: true`).

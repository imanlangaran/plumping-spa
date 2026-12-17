# Stage 5a Code Review — `plumbing-spa` (`M1`)

- **Milestone:** `M1`
- **Branch / Commit Reviewed:** `feature/plumbing-spa-M1` (`e39e521`, diff vs `main@1f45f46` and Round 1 `d01b3bd`)
- **Review Mode:** Tier 2 Holistic 10-Pass (`full`, `round: 2`)
- **Reviewer:** Vigil (`code-reviewer`)
- **Related Specs & Reports:**
  - [PRD](../../01-prd.md)
  - [Tech Spec](../../02-tech-spec.md)
  - [ADR 0001 — GitHub Pages Subpath Routing](../../02-adr/0001-github-pages-subpath-routing.md)
  - [ADR 0002 — Custom WebGL Shader & Fallback](../../02-adr/0002-custom-webgl-shader-and-fallback.md)
  - [Design System](../../02-ui/DESIGN.md) & [UI Spec](../../02-ui/README.md)
  - [Test Plan](../../03-test-plan.md)
  - [Stage 4c Implementation Report](./M1-04c-impl-report.md)

## Verdict & Checks Run

- **`review_verdict`: `approved`** (`PRODUCTION READY` for `M1` code review — 0 `Blocker`, 0 `Critical`, 0 `Major`, 1 non-blocking `Minor` dependency note `[m5]`, 1 `Nit` `[n2]`).
- **Checks Run (Observed After Commit `e39e521`):**
  - `npm run typecheck` (`tsc --noEmit`) → **Pass** (`0` errors)
  - `npm run lint` (`eslint .`) → **Pass** (`0` errors, `0` warnings)
  - `npm test` (`vitest run`) → **Pass** (`9` test files, `20` tests passed covering `T-01`–`T-14` plus `[M1]` regressions)
  - `npm run build` (`vite build`, `VITE_BASE_PATH` default `/plumbing-spa/`) → **Pass** (`dist/index.html` `2.71 kB`, CSS `28.93 kB` / gzip `5.73 kB`, JS `238.62 kB` / gzip `73.41 kB`)
  - Subpath preview check (`npx vite preview --base /plumbing-spa/`) → **Pass** (`HTTP 200` for `/plumbing-spa/`, `/plumbing-spa/favicon.svg`, `/plumbing-spa/assets/index-D97U6Zix.js`, `/plumbing-spa/assets/index-BOJmO5ll.css`)
  - Static RTL / CDN / Asset checks → **Pass** (`0` physical `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-` classes in `src/`; `0` external CDN font/script URLs; `0` root-relative `/assets/` or `/images/` references in `dist/` or `src/`)
  - `npm audit --omit=dev` → **2 prod advisories** (`1` high, `1` moderate in `react-router` / `react-router-dom` `^6.28.0`; see `[m5]` below)

---

## Scope & Reviewed vs. Unchecked Parts

- **Reviewed:** Full `M1` implementation and `d01b3bd..e39e521` fix diff across root configs (`package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `tailwind.config.ts`, `eslint.config.js`, `index.html`, `init.sh`, `.github/workflows/deploy.yml`), `dist/index.html`, `public/favicon.svg`, `src/assets/hero-portrait.svg`, `src/config/site.ts`, all `src/data/*.ts`, `src/utils/telemetry.ts`, `src/hooks/useDocumentTitle.ts`, `src/components/**`, `src/pages/**`, and all `9` test files (`20` tests).
- **Not Verified in This Stage:** Real browser E2E execution (`T-16`–`T-18` across `320px`, `390px`, `768px`, and `1280px` viewports and live WebGL/SVG rendering) — Playwright/Chromium is not installed in this environment; visual/RTL UI parity and browser E2E verification proceed to Stage 5c (`ui-designer`) and Stage 6 (`qa-engineer`).

---

## Round 1 Findings — Verified Resolved (`e39e521`)

1. **`[M1]` (`WaterRipplePortrait.tsx`) — RESOLVED:**
   - Removed `u_time` from `FRAGMENT_SHADER_SOURCE` (`lines 24-50`) and packed normalized `[0.001, 0.999]` ripple age in `u_ripples` (`lines 302-308`), eliminating `mediump float` (`fp16`) overflow after `65.5s`.
   - Added `texUploadedRef` gating (`lines 84, 273, 325`) so `drawArrays` never renders an incomplete black texture, and handled `texImage2D` errors via `webgl_texture_error` telemetry + `setWebglAvailable(false)` (`lines 110-119`).
   - Added 2 regression tests in [`src/components/home/__tests__/WaterRipplePortrait.test.tsx:162-225`](../../../src/components/home/__tests__/WaterRipplePortrait.test.tsx#L162-L225).
2. **`[M2]` (`Masthead.tsx`) — RESOLVED:**
   - Replaced `shrink-0` with `min-w-0` on the brand `<Link>` ([`src/components/layout/Masthead.tsx:110`](../../../src/components/layout/Masthead.tsx#L110)) so `<span className="truncate">` activates cleanly on `320px` viewports without clipping `"تماس فوری"` or the mobile drawer toggle.
3. **`[m1]`–`[m4]`, `[n1]` — RESOLVED:**
   - `handleHowItWorksClick` checks `prefers-reduced-motion` (`'auto'` vs `'smooth'`) and cleans up `scrollTimerRef` on unmount ([`src/components/layout/Masthead.tsx:69-100`](../../../src/components/layout/Masthead.tsx#L69-L100)).
   - Adjacent SVG map pin coordinates adjusted (`st-johns-north` `{ x: 195, y: 75 }`, `hillsdale-sw` `{ x: 245, y: 355 }`) in [`src/data/areas.ts:84,98`](../../../src/data/areas.ts#L84).
   - RTL directional icons standardized (`<ArrowLeft className="... rtl:rotate-180" />` on `"بازگشت به صفحه اصلی"`, `<ArrowRight className="... rtl:rotate-180" />` on forward cards/links) in `Masthead.tsx`, `ServiceDetailPage.tsx`, and `AreaDetailPage.tsx`.
   - `webgl_shader_error` telemetry emitted on shader/program compile/link failures ([`src/components/home/WaterRipplePortrait.tsx:185-224`](../../../src/components/home/WaterRipplePortrait.tsx#L185-L224)).
   - Detail page containers aligned to `max-w-[1200px]` in `ServiceDetailPage.tsx` and `AreaDetailPage.tsx`.

---

## Remaining Open Notes (Non-Blocking)

### [m5] `[layer: frontend]` `npm audit --omit=dev` advisories on `react-router-dom@^6.28.0` — [`package.json:19`](../../../package.json#L19)
- **What:** `npm audit --omit=dev` reports 1 high and 1 moderate advisory in `react-router` (`6.0.0 - 7.18.2`: `GHSA-wrjc-x8rr-h8h6`, `GHSA-337j-9hxr-rhxg`, `GHSA-7m2v-44vx-v55w`, `GHSA-x8j4-g9rr-8j87`).
- **Why non-blocking:** `02-tech-spec.md` §3.1 specifies `React Router ^6.28.0`, and this static `HashRouter` SPA uses zero SSR hydration and zero user-supplied redirect paths (`<Link>` and `navigate()` targets are strictly hardcoded or `<select>`-bounded). Consider upgrading to `react-router-dom@^7.18.8` in a post-M1 dependency update.

### [n2] `[layer: frontend]` WebGL setup effect dependency on `uploadTextureIfReady` — [`src/components/home/WaterRipplePortrait.tsx:88-120,365`](../../../src/components/home/WaterRipplePortrait.tsx#L88-L120)
- **What:** `uploadTextureIfReady` depends on `imageReady` and is listed in the WebGL setup `useEffect` dependency array (`line 365`), causing one benign cleanup + shader recompile when `imageReady` flips `true`. Functional behavior and cleanup are sound; can be simplified later by keeping `imageReady` in a ref inside `uploadTextureIfReady`.

---

## Verdict and Next Steps

- **`review_verdict`: `approved`** (`round: 2`, `0` open Blocker/Critical/Major findings).
- **Next Stage:** `has_ui: yes` and `risk_level: low` → route via [M1-05c-to-ui-designer.md](../../handoffs/M1-05c-to-ui-designer.md) to `ui-designer` (Pixel) for Stage 5c UI Review.

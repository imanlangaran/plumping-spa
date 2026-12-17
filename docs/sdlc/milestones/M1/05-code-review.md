# Stage 5a Code Review — `plumbing-spa` (`M1`)

- **Milestone:** `M1`
- **Branch / Commit Reviewed:** `feature/plumbing-spa-M1` (`69ab2a4`, diff vs `main@1f45f46`)
- **Review Mode:** Tier 2 Holistic 10-Pass (`full`, `round: 1`)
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

- **`review_verdict`: `changes_requested`** (`NOT PRODUCTION READY` — 2 `Major` findings in `frontend`, 0 `Blocker`, 0 `Critical`, 5 `Minor`, 1 `Nit`).
- **Checks Run (Observed After Commit `69ab2a4`):**
  - `npm run typecheck` (`tsc --noEmit`) → **Pass** (`0` errors)
  - `npm run lint` (`eslint .`) → **Pass** (`0` errors, `0` warnings)
  - `npm test` (`vitest run`) → **Pass** (`9` test files, `18` tests passed covering `T-01`–`T-14`)
  - `npm run build` (`vite build`, `VITE_BASE_PATH` default `/plumbing-spa/`) → **Pass** (`dist/index.html` `2.71 kB`, CSS `28.96 kB` / gzip `5.74 kB`, JS `238.00 kB` / gzip `73.24 kB`)
  - Subpath preview check (`npx vite preview --base /plumbing-spa/`) → **Pass** (`HTTP 200` for `/plumbing-spa/`, `/plumbing-spa/favicon.svg`, `/plumbing-spa/assets/index-CFBpBNrp.js`, `/plumbing-spa/assets/index-3ia7rFWq.css`)
  - Static RTL / CDN / Asset checks → **Pass** (`0` physical `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-` classes in `src/`; `0` external CDN font/script URLs; `0` root-relative `/assets/` or `/images/` references in `dist/` or `src/`)
  - `npm audit --omit=dev` → **8 total / 2 prod advisories** (`1` high, `1` moderate in `react-router` / `react-router-dom` `^6.28.0`; see `[m5]` below)

---

## Scope & Reviewed vs. Unchecked Parts

- **Reviewed:** Root configs (`package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `tailwind.config.ts`, `eslint.config.js`, `index.html`, `init.sh`, `.github/workflows/deploy.yml`), `dist/index.html`, `public/favicon.svg`, `src/assets/hero-portrait.svg`, `src/config/site.ts`, all `src/data/*.ts`, `src/utils/telemetry.ts`, `src/hooks/useDocumentTitle.ts`, `src/components/**`, `src/pages/**`, and all `9` test files (`T-01`–`T-14`).
- **Not Verified in This Stage:** Real browser E2E execution (`T-16`–`T-18` across `320px`, `390px`, `768px`, and `1280px` viewports and live WebGL/SVG rendering) — Playwright/Chromium is not installed in this environment; browser E2E verification is assigned to Stage 5c (`ui-designer`) and Stage 6 (`qa-engineer`).

---

## Blockers / Critical

None.

---

## Major Findings

### [M1] `[layer: frontend]` WebGL1 shader `mediump float` timestamp overflow (`> 65.5s`) and incomplete-texture black-out — [`src/components/home/WaterRipplePortrait.tsx:25-39,189-202,221-285,308`](../../../src/components/home/WaterRipplePortrait.tsx#L25-L39)

- **What:**
  1. `FRAGMENT_SHADER_SOURCE` declares `precision mediump float;` (`line 25`) and computes `float age = (u_time - ripple.z) / 950.0;` (`line 38`) using raw `performance.now()` / `requestAnimationFrame` millisecond timestamps (`u_time` at `line 254` and `r.startTime` at `line 275`).
  2. In `renderFrame` (`lines 221-265`), `glCtx.drawArrays(glCtx.TRIANGLES, 0, 6)` executes on pointer movement even if `imageReady` is still `false` or if `texImage2D` threw inside the silent `try/catch` (`lines 189-202`).
  3. Placing `imageReady` in the WebGL setup `useEffect` dependency array (`line 308`) compiles and links the WebGL program on mount, then immediately destroys and recompiles the entire WebGL pipeline once `img.onLoad` fires.
- **Why it matters:**
  - In GLSL ES 1.00 (WebGL1), `mediump float` only guarantees `(-2^14, +2^14)` range / IEEE-754 `fp16` (`max = 65504.0`). On mobile GPUs (iOS Safari / Android Adreno / Mali where `mediump` is true `fp16`), after `~16.4s` on the page `u_time - ripple.z` loses integer precision into jerky steps, and after `~65.5s` (`65,504 ms`) both `u_time` and `ripple.z` overflow to `Infinity`, yielding `Inf - Inf = NaN` and corrupting/blacking out the hero portrait.
  - Sampling an unuploaded `TEXTURE_2D` in WebGL1 (when pointer moves precede `imageReady` or `texImage2D` throws) renders opaque black `(0, 0, 0, 1)` over the static `<img>` fallback instead of degrading cleanly.
- **Fix:**
  1. Compute normalized ripple age `const age = Math.min(1, Math.max(0, (now - r.startTime) / RIPPLE_DURATION_MS))` in JS when packing `u_ripples` (`packed[i * 3 + 2] = age`), and replace `float age = (u_time - ripple.z) / 950.0;` with `float age = ripple.z;` (checking `ripple.z > 0.0 && ripple.z < 1.0`, removing `u_time` completely so all shader floats stay in `[0, 1]`).
  2. Track texture upload success (`texUploadedRef`). If `texImage2D` throws, emit `emitTelemetry` and call `setWebglAvailable(false)` rather than silently drawing an incomplete black texture. Guard `renderFrame` / `handlePointer` so `drawArrays` never runs while `!texUploadedRef.current`.
  3. Decouple texture upload from shader compilation (upload `texImage2D` when `imageReady` flips `true` without tearing down and recompiling the shader program).
- **Verify:** Unit test in `WaterRipplePortrait.test.tsx` confirming `u_ripples` packs normalized `[0, 1)` ages (independent of large `performance.now()` timestamps like `1_000_000`), and confirming `texImage2D` failure falls back cleanly with `<canvas>` unmounted.

### [M2] `[layer: frontend]` Brand `<Link>` in `Masthead` uses `shrink-0` without `min-w-0`, defeating `truncate` at `320px` — [`src/components/layout/Masthead.tsx:89-102`](../../../src/components/layout/Masthead.tsx#L89-L102)

- **What:**
  ```tsx
  <Link
    to="/"
    className="inline-flex items-center gap-2.5 min-h-[44px] font-extrabold text-base text-primary shrink-0 rounded-md"
  >
    ...
    <span className="truncate">{siteConfig.businessName}</span>
  </Link>
  ```
- **Why it matters:** At `320px` viewport (`288px` inner width after `px-4`), the brand link (`36px` mark + `10px` gap + `"لوله‌کشی آبِ آرام"` `~110px`) plus the `shrink-0` action cluster (`"تماس فوری"` pill `~96px` + `gap-2` `8px` + `w-11` `44px` menu toggle = `~148px`) plus flex `gap-2` (`8px`) exceeds `288px` (`~312px > 288px`). Because `<Link>` sets `shrink-0` and omits `min-w-0`, `<span className="truncate">` can never shrink or truncate, causing horizontal overflow or clipping of the mobile menu button at `320px` (violating `US-1.1` AC-3 and `US-4.1` AC-1).
- **Fix:** Replace `shrink-0` with `min-w-0` on the brand `<Link>` (`src/components/layout/Masthead.tsx:92`) so `<span className="truncate">` shrinks cleanly on `320px` screens while keeping the right-hand `"تماس فوری"` + drawer toggle cluster `shrink-0` and completely visible.
- **Verify:** `npm test` + browser `320px` viewport check (`document.documentElement.scrollWidth <= window.innerWidth` and header `scrollWidth <= clientWidth`).

---

## Minor & Nit Findings

### [m1] `[layer: frontend]` `handleHowItWorksClick` ignores `prefers-reduced-motion` and leaves an uncleaned timeout — [`src/components/layout/Masthead.tsx:72-82`](../../../src/components/layout/Masthead.tsx#L72-L82)
- **What:** Calls `scrollIntoView({ behavior: 'smooth' })` unconditionally and uses `window.setTimeout(..., 60)` without cleanup on unmount. CSS `@media (prefers-reduced-motion: reduce) { scroll-behavior: auto !important; }` does not override explicit JS `{ behavior: 'smooth' }` in all browsers.
- **Fix:** Read `window.matchMedia('(prefers-reduced-motion: reduce)').matches` to select `'auto'` vs `'smooth'`, and store/clear the timer in a ref on unmount.

### [m2] `[layer: frontend]` Adjacent map pin badges overlap vertically on `< 400px` mobile viewports — [`src/components/home/ServiceAreasMap.tsx:93-123`](../../../src/components/home/ServiceAreasMap.tsx#L93-L123)
- **What:** `st-johns-north` (`x: 205, y: 95`) and `pearl-nw` (`x: 265, y: 175`) render `min-h-[44px]` pill links over an `800x500` SVG (`~288x180px` at `320px` width), leaving only `~29px` vertical center-to-center distance.
- **Fix:** Adjust pin spacing/coordinates slightly or use compact pin markers with `44x44px` hit areas (`before:` pseudo-target) on narrow viewports so pin labels do not collide while keeping the full card list below.

### [m3] `[layer: frontend]` Inconsistent RTL directional arrow usage on detail pages and mobile drawer — [`src/pages/ServiceDetailPage.tsx:37`](../../../src/pages/ServiceDetailPage.tsx#L37), [`src/pages/AreaDetailPage.tsx:38,113`](../../../src/pages/AreaDetailPage.tsx#L38), [`src/components/layout/Masthead.tsx:247,264`](../../../src/components/layout/Masthead.tsx#L247)
- **What:** `"بازگشت به صفحه اصلی"` uses `<ArrowRight className="w-4 h-4 rtl:rotate-180" />`, which rotates to point left (`←`, forward in RTL) instead of right (`→`, back in RTL). Meanwhile `Masthead.tsx:247,264` and `AreaDetailPage.tsx:113` use `<ArrowLeft />` without `rtl:rotate-180`, whereas `ServicesExplorer.tsx:98` and `ServiceAreasMap.tsx:155` use `<ArrowRight className="... rtl:rotate-180" />`.
- **Fix:** Use `<ArrowLeft className="w-4 h-4 rtl:rotate-180" />` on `"بازگشت به صفحه اصلی"` (pointing `→` back in RTL) and consistently use `<ArrowRight className="w-4 h-4 rtl:rotate-180" />` on forward navigation links.

### [m4] `[layer: frontend]` Missing telemetry event when WebGL shader compile or program link fails — [`src/components/home/WaterRipplePortrait.tsx:142-167`](../../../src/components/home/WaterRipplePortrait.tsx#L142-L167)
- **What:** `webgl_unavailable` and `webgl_context_lost` emit non-PII telemetry via `emitTelemetry`, but shader/program compilation failure returns silently without emitting `webgl_shader_error`.
- **Fix:** Call `emitTelemetry({ event: 'webgl_shader_error', component: 'WaterRipplePortrait', webglSupported: false, reducedMotion })` before `setWebglAvailable(false)`.

### [m5] `[layer: frontend]` `npm audit --omit=dev` advisories on `react-router-dom@^6.28.0` — [`package.json:19`](../../../package.json#L19)
- **What:** `npm audit --omit=dev` reports 1 high and 1 moderate advisory in `react-router` (`6.0.0 - 7.18.2`: `GHSA-wrjc-x8rr-h8h6`, `GHSA-337j-9hxr-rhxg`, `GHSA-7m2v-44vx-v55w`, `GHSA-x8j4-g9rr-8j87`).
- **Why it is Minor here:** `02-tech-spec.md` §3.1 specifies `React Router ^6.28.0`, and this static `HashRouter` SPA uses zero SSR hydration and zero user-supplied redirect paths (`<Link>` and `navigate()` targets are strictly hardcoded or `<select>`-bounded). Note for post-M1 maintenance if upgrading to `react-router-dom@^7.18.8`.

### [n1] `[layer: frontend]` Container `max-w-[1120px]` on detail pages vs `max-w-[1200px]` in `DESIGN.md` — [`src/pages/ServiceDetailPage.tsx:32,85`](../../../src/pages/ServiceDetailPage.tsx#L32), [`src/pages/AreaDetailPage.tsx:33,75`](../../../src/pages/AreaDetailPage.tsx#L33)
- **Fix:** Align detail page containers to `max-w-[1200px]` to match `Masthead`, `HomePage`, `Footer`, and `02-ui/DESIGN.md`.

---

## Observability, Compliance & Test Coverage Summary

- **Observability Contract (`02-tech-spec.md` §6):** `has_backend: no` and `has_db: no` (backend metrics/health endpoints `N/A`). `src/utils/telemetry.ts` emits strictly non-PII structured JSON events (`AppErrorBoundary` `render_error_caught`, `WaterRipplePortrait` `webgl_unavailable` / `webgl_context_lost`) in `DEV`/`test` with zero PII/secrets.
- **ADR & Spec Compliance:** `ADR 0001` (`HashRouter`, `VITE_BASE_PATH`, `%BASE_URL%favicon.svg`, zero root-relative `/assets/`), `ADR 0002` (WebGL1 + reduced-motion + static `<img>` fallback, subject to `[M1]`), Farsi RTL (`<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `Plumber` JSON-LD `inLanguage: "fa"`, self-hosted `@fontsource/vazirmatn`, logical Tailwind utilities, `dir="ltr"` bidi isolation, `isPlaceholder: true` markers) are all properly implemented.
- **Tests & Coverage Gaps:** `T-01`–`T-14` (`18` tests across `9` files) and `T-15` static/preview checks pass. Add unit coverage in `WaterRipplePortrait.test.tsx` for `[M1]` (normalized `[0, 1]` age packing under large `performance.now()` timestamps and `texImage2D` error fallback) and verify `320px` masthead overflow (`[M2]`) in `T-17`.

---

## Verdict and Next Steps

- **`review_verdict`: `changes_requested`** (Tier 2 `round: 1 <= 2`, owning layer: `frontend`).
- **Next Stage:** Route via [M1-fix-r1-to-frontend-implementer.md](../../handoffs/M1-fix-r1-to-frontend-implementer.md) to `frontend-implementer` (Prism) to resolve `[M1]` and `[M2]` (and optionally `[m1]`–`[m4]`, `[n1]`), re-verify `typecheck`, `lint`, `test`, and `build`, then return to Stage 5a (`code-reviewer`, `round: 2`, `review_mode: full`) before proceeding to Stage 5c (`ui-designer`).

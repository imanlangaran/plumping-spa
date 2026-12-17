# Stage 3 Test Plan: Stillwater Plumbing Local Service SPA (`plumbing-spa`)

- **Milestone:** `M1`
- **Owner:** Quinn (`qa-engineer`)
- **Source Specs:**
  - [01-prd.md](./01-prd.md) (`US-1.1` through `US-4.2`)
  - [02-tech-spec.md](./02-tech-spec.md)
  - [0001-github-pages-subpath-routing.md](./02-adr/0001-github-pages-subpath-routing.md)
  - [0002-custom-webgl-shader-and-fallback.md](./02-adr/0002-custom-webgl-shader-and-fallback.md)
  - [02-ui/README.md](./02-ui/README.md) & [02-ui/DESIGN.md](./02-ui/DESIGN.md)
- **Baseline:** `main@40d0132` (pre-implementation; 0 application source files; Node `v24.18.0`, npm `11.16.0` verified in Tech Spec).

---

## 1. Scope & Test Levels

- **In Scope (`M1`, `has_db: no`, `has_backend: no`, `has_frontend: yes`):**
  1. **Unit & Component Tests (`vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `@testing-library/user-event` + `jsdom`):**
     - `src/data/__tests__/dataIntegrity.test.ts`
     - `src/components/layout/__tests__/Masthead.test.tsx`
     - `src/components/home/__tests__/WaterRipplePortrait.test.tsx`
     - `src/components/home/__tests__/ServiceAreaFinder.test.tsx`
     - `src/components/home/__tests__/ServicesExplorer.test.tsx`
     - `src/components/home/__tests__/ServiceAreasMap.test.tsx`
     - `src/components/home/__tests__/HowItWorksBand.test.tsx`
     - `src/pages/__tests__/DetailRoutes.test.tsx`
     - `src/components/common/__tests__/AppErrorBoundary.test.tsx`
  2. **Static Analysis, Build & Subpath Asset Checks (`tsc --noEmit`, `eslint`, `npm run build`, `vite preview --base /plumbing-spa/`):**
     - TypeScript strict check and ESLint (`typescript-eslint`, `react-hooks`, `jsx-a11y`).
     - RTL logical Tailwind utility check (guarding against physical `ml-`, `mr-`, `left-`, `right-` classes where logical `ms-`, `me-`, `start-`, `end-` are required).
     - `dist/index.html` inspection: `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `LocalBusiness` (`Plumber`) JSON-LD (`inLanguage: "fa"`), zero external CDN font/script calls, and zero root-relative `/assets/...` or `/images/...` paths.
     - Local subpath HTTP `200` preview check via `vite preview --base /plumbing-spa/`.
  3. **Browser E2E, RTL & Responsive Viewport Checks (Playwright / browser runtime against `vite preview --base /plumbing-spa/`):**
     - Viewports: `320px`, `390px`, `768px`, and `1280px` (`scrollWidth <= innerWidth`, `0px` horizontal overflow).
     - Touch target minimum height/sizing (`>= 44px`) on mobile primary controls.
     - Interactive mega-menus, finder routing, Services Explorer filtering, SVG river map navigation, detail pages, and unknown-route `NotFoundView` recovery.
     - `prefers-reduced-motion: reduce` emulation, `dir="ltr"` bidi isolation on phone/email/ZIPs, and `rtl:rotate-180` directional icon mirroring.
- **Out of Scope / Not Runnable Locally:**
  - **Live GitHub Pages CDN deployment (`https://<username>.github.io/plumbing-spa/`):** Cannot be tested until the user pushes/merges `main` to GitHub. Mitigated locally via `npm run build` with `VITE_BASE_PATH=/plumbing-spa/` and `vite preview --base /plumbing-spa/`.
  - **Real backend/DB persistence:** `N/A` (`has_db: no`, `has_backend: no`).

---

## 2. Environment & Fixtures

- **Config / Flags:**
  - `VITE_BASE_PATH=/plumbing-spa/` (default production subpath in `vite.config.ts`).
  - `isPlaceholder: true` markers in `src/config/site.ts` and `src/data/reviews.ts` for fictional demo contact `(503) 555-0148` (`tel:+15035550148`) and `hello@stillwaterplumbing.example` (`mailto:hello@stillwaterplumbing.example`).
- **Mocks / Seeds (Vitest `jsdom`):**
  - `window.matchMedia` mock supporting `(prefers-reduced-motion: reduce)` initial state and `change` event listeners.
  - `IntersectionObserver` mock for `HowItWorksBand` scroll-progress visibility tests.
  - `HTMLCanvasElement.prototype.getContext` mock for `WaterRipplePortrait` (returning `null` for unsupported WebGL, or mock WebGL1 context + `webglcontextlost` event dispatch).
  - Static Farsi domain modules (`src/data/services.ts`, `src/data/areas.ts`, `src/data/reviews.ts`, `src/data/stats.ts`, `src/data/processSteps.ts`) serve as deterministic fixtures.

---

## 3. Scenario Matrix (`M1`)

| ID | Milestone & Requirement / AC | Level | Precondition & Input | Exact Pass Condition | Status |
|---|---|---|---|---|---|
| `T-01` | `M1` / `US-3.1`, Tech Spec §3.3, Farsi/RTL | Unit (`dataIntegrity.test.ts`) | Load `siteConfig`, `services`, `areas`, `reviews`, `stats`, `processSteps` | All `services` and `areas` slugs are unique ASCII kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`); every `featuredServiceSlugs` and `review.serviceSlug` resolves to a valid service; visible copy contains Farsi characters; `siteConfig.isPlaceholder === true`, phone uses `555-01xx`, email uses `.example`, and all reviews have `isPlaceholder === true`. | Planned |
| `T-02` | `M1` / `US-1.1` AC-1 (Sticky Masthead & Call CTA) | Component (`Masthead.test.tsx`) | Render `Masthead` inside `MemoryRouter` | Sticky header (`sticky top-0`) renders Farsi brand link to `/` and visible `"تماس فوری"` pill with `href="tel:+15035550148"`. | Planned |
| `T-03` | `M1` / `US-1.1` AC-2 (Mega-Menu Open, Escape & Navigation) | Component (`Masthead.test.tsx`) | Click `خدمات` or `محدوده خدمات` mega-menu trigger; then press `Escape` or click outside or select an item | Trigger updates `aria-expanded="true"` and `aria-controls`; `Escape` closes menu and returns focus to trigger; click-outside closes menu; selecting an item navigates to `#/services/:slug` or `#/areas/:slug` and closes menu. | Planned |
| `T-04` | `M1` / `US-1.1` AC-3 (Mobile Drawer) | Component (`Masthead.test.tsx`) | Render `Masthead` and toggle mobile menu button | Mobile drawer opens with `aria-expanded="true"`, lists all services, areas, `tel:` and `mailto:` CTAs, and closes on link click or `Escape`. | Planned |
| `T-05` | `M1` / `US-1.2` AC-1 & AC-3 (WebGL1 Fallback: Null Context) | Component (`WaterRipplePortrait.test.tsx`) | Mock `getContext` returning `null` (or throwing); `prefers-reduced-motion: reduce` is `false` | Baseline `<img>` with local portrait asset, explicit `width`/`height`, and Farsi `alt` is rendered; `<canvas>` is omitted/unmounted; zero console errors or uncaught exceptions. | Planned |
| `T-06` | `M1` / `US-1.2` AC-3, Tech Spec §4 (`webglcontextlost`) | Component (`WaterRipplePortrait.test.tsx`) | Mock valid WebGL1 context, mount `WaterRipplePortrait`, dispatch `webglcontextlost` event on `<canvas>` | Listener calls `preventDefault()`, cancels `requestAnimationFrame`, disposes WebGL resources, hides/unmounts `<canvas>`, and keeps static `<img>` visible with zero errors. | Planned |
| `T-07` | `M1` / `US-1.2` AC-3, Tech Spec §4 (`prefers-reduced-motion`) | Component (`WaterRipplePortrait.test.tsx`) | Mock `prefers-reduced-motion: reduce` initially `true`, and also test toggling from `false` -> `true` via `change` listener | `<canvas>` is not mounted when initially reduced; when toggled mid-session to `reduce`, `<canvas>` and `requestAnimationFrame` are torn down cleanly. | Planned |
| `T-08` | `M1` / `US-1.2` AC-2 (Hero Finder: Service + Area) | Component (`ServiceAreaFinder.test.tsx`) | Select a `serviceSlug` and `areaSlug` and submit `"بررسی پوشش و جزئیات"` | Navigates to `/services/${serviceSlug}?area=${areaSlug}` (or passes selected area state). | Planned |
| `T-09` | `M1` / `US-1.2` AC-2 (Hero Finder: Area-Only & Empty Validation) | Component (`ServiceAreaFinder.test.tsx`) | (a) Select only `areaSlug` and submit; (b) Submit with both selects empty | (a) Navigates to `/areas/${areaSlug}`; (b) Keeps focus on first `<select>` and renders Farsi guidance message inside `role="status"` without navigating. | Planned |
| `T-10` | `M1` / `US-2.1` AC-1 (Services Explorer Filtering) | Component (`ServicesExplorer.test.tsx`) | Render `ServicesExplorer` and click category filter tabs (`همه`, `اورژانسی`, `گرفتگی لوله`, `آبگرمکن`, `شیرآلات و لوله‌کشی`) | Active tab updates `aria-selected="true"` (or `aria-pressed="true"`), visible service cards filter to matching category, and each card links to `/services/:slug`. | Planned |
| `T-11` | `M1` / `US-2.2` AC-1, AC-2, AC-3 (SVG River Map & Keyboard Nav) | Component (`ServiceAreasMap.test.tsx`) | Render `ServiceAreasMap`; inspect decorative river `<svg>` and interactive pins/list | Decorative river geometry has `aria-hidden="true"`; each neighborhood pin/list item has descriptive Farsi `aria-label`, `focus-visible` ring class, and navigates to `/areas/:slug` on click or keyboard `Enter`/`Space`. | Planned |
| `T-12` | `M1` / `US-3.1` AC-1 & AC-2 (How It Works & Reduced Motion) | Component (`HowItWorksBand.test.tsx`) | Render `HowItWorksBand` with `prefers-reduced-motion: reduce` enabled | All 4 Farsi process steps render clearly in a static `100%` visible/completed state without scroll-jacking or motion animations. | Planned |
| `T-13` | `M1` / `US-2.1` AC-2/3, `US-2.2` AC-2 (Detail Routes & 404) | Component (`DetailRoutes.test.tsx`) | Render router at `/services/emergency-leak?area=hawthorne-se`, `/areas/hawthorne-se`, `/services/bad-slug`, `/areas/bad-slug`, and `/unknown-path` | Valid service/area routes render full Farsi details, highlighted area (for `?area=`), `tel:`/`mailto:` CTAs, and back-to-home link; invalid slugs/routes render `NotFoundView` with Farsi recovery message, home link, and `"تماس فوری"` CTA. | Planned |
| `T-14` | `M1` / Tech Spec §4 (`AppErrorBoundary`) | Component (`AppErrorBoundary.test.tsx`) | Render a child component that throws during render inside `AppErrorBoundary` | Error boundary catches render error, emits non-PII diagnostic event (zero PII/secrets), and renders Farsi fallback card with `"تماس فوری"` (`tel:`) and `"بارگذاری مجدد صفحه"` actions. | Planned |
| `T-15` | `M1` / `US-4.2` AC-1/2/3 & Farsi/RTL Contract | Integration / Build (`tsc`, `eslint`, `vite build`, `dist/` check) | Run `npm run typecheck`, `npm run lint`, `npm run build` (`VITE_BASE_PATH=/plumbing-spa/`), and inspect `dist/index.html` + `src/` | Zero TypeScript/ESLint errors; zero physical `ml-`/`mr-`/`left-`/`right-` classes bypassing RTL logical utilities; `dist/index.html` has `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `<script type="application/ld+json">` with `"@type":"Plumber"` & `"inLanguage":"fa"`, zero external CDN font/script URLs, and zero root-relative `/assets/...` paths. | Planned |
| `T-16` | `M1` / `US-4.2` AC-1 & AC-2 (Subpath Preview) | E2E / Browser (`vite preview --base /plumbing-spa/`) | Start `vite preview --base /plumbing-spa/`; visit `/plumbing-spa/`, navigate to `#/services/:slug` and `#/areas/:slug`, and hard-reload | All JS, CSS, font (`@fontsource/vazirmatn`), and portrait assets load with HTTP `200`; zero `404` or console errors; hard reload on deep link restores exact view. | Planned |
| `T-17` | `M1` / `US-4.1` AC-1/2, `US-1.1` AC-3 (RTL Mobile Viewports & Tap Targets) | E2E / Browser (`320px`, `390px`, `768px`, `1280px`) | Open home, service detail, area detail, and not-found views in real browser at `320x640`, `390x844`, `768x1024`, `1280x800` | `document.documentElement.scrollWidth <= window.innerWidth` (`0px` overflow) at all 4 widths; primary buttons/links/inputs have bounding height `>= 44px`; phone `(503) 555-0148`, email, and ZIP codes sit in `dir="ltr"` isolated spans; directional icons mirror cleanly in RTL. | Planned |
| `T-18` | `M1` / `US-1.2` AC-3, `US-3.1` AC-2, `US-2.2` AC-3 (Browser Reduced-Motion & Keyboard E2E) | E2E / Browser | Emulate `prefers-reduced-motion: reduce` in browser; tab from skip-link through masthead, finder, explorer, and SVG river map | Skip-link (`پرش به محتوای اصلی`) is first focus stop; hero `<canvas>` is absent; `HowItWorksBand` steps are 100% visible; keyboard `Enter`/`Space` activates map pins and mega-menus cleanly. | Planned |

---

## 4. Exit Criteria (Stage 6 Gate)
- All scenarios `T-01` through `T-18` execute cleanly after the final Stage 4c/5a/5c edits with observed command output (`pass`).
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` pass with zero errors or skipped assertions.
- Zero horizontal overflow (`scrollWidth <= innerWidth`) confirmed across `320px`, `390px`, `768px`, and `1280px` in RTL (`lang="fa"`, `dir="rtl"`).
- `vite preview --base /plumbing-spa/` serves `/plumbing-spa/` and all bundled assets with HTTP `200` and zero console/network errors.

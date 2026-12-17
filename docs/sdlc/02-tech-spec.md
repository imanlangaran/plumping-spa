# Tech Spec: Stillwater Plumbing Local Service SPA (`plumbing-spa`)

- **Status:** Approved (Stage 2a Autonomous Pipeline)
- **Author:** Orion (Architect)
- **Related PRD / Story:** [01-prd.md](./01-prd.md) (`US-1.1` through `US-4.2`)
- **Related ADRs:**
  - [0001-github-pages-subpath-routing.md](./02-adr/0001-github-pages-subpath-routing.md) (`Accepted`) — Hash routing (`HashRouter`) + configurable Vite `base` (`VITE_BASE_PATH`) for GitHub Pages subpath deployment.
  - [0002-custom-webgl-shader-and-fallback.md](./02-adr/0002-custom-webgl-shader-and-fallback.md) (`Accepted`) — Lightweight custom WebGL1 fragment shader progressive enhancement with static `<img>` fallback.

## 1. Summary
`plumbing-spa` is a static, frontend-only React + TypeScript + Vite + Tailwind CSS single-page application in **Farsi (Persian)** with full **RTL (`dir="rtl"`, `lang="fa"`)** layout and typography, deployed to GitHub Pages under a repository subpath (default `/plumbing-spa/`). The architecture keeps zero backend, zero database, and zero secrets (`has_db: no`, `has_backend: no`, `has_frontend: yes`), organizing typed Farsi local domain data for services, neighborhood service areas, reviews, stats, and contact configuration behind `HashRouter` routes (`/`, `/services/:slug`, `/areas/:slug`, and `*` fallback). Visual progressive enhancements (WebGL1 hero portrait water-ripple and scroll-progress process band) strictly honor `prefers-reduced-motion: reduce` and degrade cleanly on non-WebGL or narrow (`320px`/`390px`) mobile viewports.

## 2. Current Behaviour (Verified)
At Stage 2a, no application source code or Node dependencies exist in `/home/iman/Code/myGithub/plumbing-spa`:
- SDLC tracking & intake: `docs/sdlc/README.md:1-23`, `docs/sdlc/00-intake.md:1-24`
- Product requirements: `docs/sdlc/01-prd.md:1-166`
- Stage handoffs: `docs/sdlc/handoffs/01-to-product-manager.md:1-45`, `docs/sdlc/handoffs/02a-to-architect.md:1-53`
- Git baseline & bootstrap placeholder: `.gitignore:1-6`, `init.sh:1-5` (`echo "plumbing-spa init.sh placeholder"`)
- Environment runtime verified: Node `v24.18.0`, npm `11.16.0` (target compatibility: Node `>=20`).

## 3. Proposed Design & Contracts

### 3.1 Tech Stack, Localization (Farsi / RTL) & Build Configuration
- **Framework:** React `^18.3.1`, TypeScript `^5.6.0`, React Router `^6.28.0` (`HashRouter`).
- **Build Tool:** Vite `^6.0.0` (`@vitejs/plugin-react`).
- **Language & RTL Directionality:**
  - Root HTML sets `<html lang="fa" dir="rtl">` in `index.html`.
  - **All user-facing UI copy, navigation labels, service/area titles & descriptions, stats, process steps, reviews, error states, ARIA labels, and SEO metadata MUST be written in natural Farsi (Persian).**
  - **Farsi/RTL Typography:** Use a self-hosted Persian webfont (such as `@fontsource/vazirmatn` or `@fontsource-variable/vazirmatn`) with clean system fallback (`'Vazirmatn', Tahoma, sans-serif`) so fonts render reliably offline and under GitHub Pages subpath hosting with zero external CDN failures.
  - **RTL Layout Discipline:** Use Tailwind CSS logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`) instead of physical `ml-*`/`mr-*`/`left-*`/`right-*`. Directional icons (arrows/chevrons) must mirror cleanly in RTL (`rtl:rotate-180` where applicable), and phone numbers/email strings inside RTL prose MUST use `<span dir="ltr">` (or `unicode-bidi: isolate`) so numerals and punctuation never scramble.
  - **Route Slugs:** Keep URL route slugs in clean ASCII kebab-case (e.g., `#/services/emergency-leak`, `#/areas/vanak`) for reliable sharing without percent-encoding, while displaying full Farsi names and descriptions in the UI.
- **Styling:** Tailwind CSS `^3.4.0` + PostCSS + Autoprefixer, with design tokens aligned to Stage 2b `02-ui/DESIGN.md` (including pine-green `#163c36` primary hero surface).
- **Icons & Visuals:** `lucide-react` (tree-shaken icons) + bespoke inline SVG illustrations (brand mark, Willamette River neighborhood map) + local bundled hero portrait asset (`src/assets/hero-portrait.webp` or `.png`/`.svg` rasterized safely without external CDN dependencies).
- **Quality & Testing:** `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `eslint` (`typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`), and `tsc --noEmit`.

#### Vite Subpath Config Contract (`vite.config.ts`)
```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : (process.env.VITE_BASE_PATH || '/plumbing-spa/'),
}));
```
- **Asset resolution rule:** Every static asset in `src/` MUST use ES module imports; any file in `public/` (such as favicon or `og-image`) MUST be referenced via `${import.meta.env.BASE_URL}<file>` (or Vite `%BASE_URL%` in `index.html`). Root-relative `/assets/...` or `/images/...` strings are forbidden.

### 3.2 Client Route Contract (`HashRouter`)
| Route Pattern | View Component | Behavior |
|---|---|---|
| `/` | `HomePage` | Full landing flow: Hero + Finder, Stats Row, Services Explorer, How It Works, Service Areas SVG River Map, Reviews, Closing CTA Band |
| `/services/:slug` | `ServiceDetailPage` | Resolves `slug` via `getServiceBySlug(slug)`. If `undefined`, renders `NotFoundView` with contextual message and link back to `/` |
| `/areas/:slug` | `AreaDetailPage` | Resolves `slug` via `getAreaBySlug(slug)`. If `undefined`, renders `NotFoundView` with contextual message and link back to `/` |
| `*` | `NotFoundView` | Clear 404 fallback state with home link and direct `tel:`/`mailto:` CTAs |

### 3.3 Domain Data & Config Contracts (`src/config/` & `src/data/`)
All business identity, phone, email, and reviews are static TypeScript modules in **Farsi (Persian)** with zero network requests and no database (`has_db: no`, `has_backend: no`). Fictional demo values MUST be isolated in `src/config/site.ts` and `src/data/reviews.ts` with `isPlaceholder: true` so real client values can replace them in one edit.

```ts
// src/config/site.ts
export interface SiteConfig {
  isPlaceholder: true; // Flip/remove when real client copy is supplied
  businessName: string; // Farsi demo name, e.g. "لوله‌کشی آبِ آرام (نسخه نمایشی)"
  cityRegion: string; // Farsi placeholder service city/region
  tagline: string; // Farsi hero tagline
  phoneDisplay: string; // Fictional placeholder phone formatted inside dir="ltr" span
  phoneHref: `tel:${string}`; // Safe fictional placeholder tel: URI
  email: string; // "hello@stillwaterplumbing.example" (or localized .example placeholder)
  emailHref: `mailto:${string}`;
  hours: string; // Farsi service hours (e.g. "پاسخگویی شبانه‌روزی ۲۴/۷...")
  licenseLabel: string; // Farsi placeholder license note ("پروانه کسب نمونه")
  addressPlaceholder: string; // Farsi placeholder address ("آدرس نمایشی")
}

// src/data/services.ts
export type ServiceCategory = 'emergency' | 'drains' | 'water-heaters' | 'fixtures-pipes';

export interface ServiceItem {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  responseEstimate: string;
  includedChecklist: string[];
  commonSymptoms: string[];
  iconKey: 'wrench' | 'droplets' | 'flame' | 'gauge' | 'shield' | 'pipe';
}

// src/data/areas.ts
export interface ServiceArea {
  slug: string;
  name: string;
  quadrant: 'NW' | 'NE' | 'SE' | 'SW' | 'North' | 'Metro South';
  shortSummary: string;
  coverageDetails: string;
  zipCodes: string[];
  arrivalWindow: string;
  landmarks: string[];
  /** Normalized coordinates inside the 800x500 SVG river map viewBox */
  mapPin: { x: number; y: number };
  featuredServiceSlugs: string[];
}

// src/data/reviews.ts
export interface CustomerReview {
  id: string;
  authorLabel: string;
  neighborhood: string;
  serviceSlug: string;
  rating: 5 | 4;
  quote: string;
  dateLabel: string;
  isPlaceholder: true;
}
```

### 3.4 Component Architecture (`src/components/` & `src/pages/`)
1. **`SiteLayout` (`src/components/layout/SiteLayout.tsx`):**
   - Renders skip-to-content link (`<a href="#main-content">Skip to main content</a>`), `Masthead`, `<main id="main-content" tabIndex={-1}>`, and `Footer`.
2. **`Masthead` (`src/components/layout/Masthead.tsx`):**
   - Sticky (`sticky top-0 z-40`), single-row height without horizontal overflow down to `320px`.
   - Desktop (`md+`): Brand logo link (`/`), `Services` mega-menu button, `Service Areas` mega-menu button, `"How it works"` anchor/scroll action, and always-visible `"Call now"` pill (`siteConfig.phoneHref`).
   - Mega-menu accessibility: `aria-expanded`, `aria-controls`, `Escape` closes menu and returns focus to trigger button, click-outside closes menu, selecting any item navigates to `/services/:slug` or `/areas/:slug` and closes menu.
   - Mobile (`<md`): Compact brand + visible `"Call now"` pill + menu toggle button opening an accessible mobile drawer listing all services, areas, and email/phone CTAs.
3. **`HeroSection` (`src/components/home/HeroSection.tsx`):**
   - Pine-green (`#163c36`) surface with high-contrast text (`>= 4.5:1`), `WaterRipplePortrait`, primary `"Call now"` (`tel:`) and secondary `"Email us"` (`mailto:`) CTAs, and `ServiceAreaFinder`.
   - **`ServiceAreaFinder` routing contract:** Two `<select>` controls (`Service` and `Service Area`) + submit button (`"Check availability"`):
     - If `serviceSlug` is chosen (with or without area): navigates to `/services/${serviceSlug}` (passing `?area=${areaSlug}` query param or router state so `ServiceDetailPage` highlights the selected neighborhood!).
     - If only `areaSlug` is chosen: navigates to `/areas/${areaSlug}`.
     - If neither is chosen: focuses the first select and displays an inline accessible hint (`role="status"`).
4. **`WaterRipplePortrait` (`src/components/home/WaterRipplePortrait.tsx`):**
   - Always renders baseline `<img>` (local bundled portrait, explicit `width`/`height` to prevent CLS, descriptive `alt`).
   - Conditionally overlays a `<canvas aria-hidden="true">` running a WebGL1 fragment shader when `prefersReducedMotion === false` AND `getContext('webgl' | 'experimental-webgl')` succeeds.
   - Responds to pointer move/down with capped ripple queue (max 4 active ripples) and pauses `requestAnimationFrame` once ripples decay.
   - Subscribes to `matchMedia('(prefers-reduced-motion: reduce)')` changes and `webglcontextlost`, tearing down WebGL resources cleanly.
5. **`StatsRow`, `ServicesExplorer`, `HowItWorksBand`, `ServiceAreasMap`, `ReviewsBand`, `ClosingCtaBand`:**
   - **`ServicesExplorer`:** Category filter tabs (`All`, `Emergency`, `Drains`, `Water Heaters`, `Fixtures & Pipes`) using semantic `role="tablist"`/`role="tab"` or clear filter buttons with `aria-pressed`, updating visible service cards linking to `/services/:slug`.
   - **`HowItWorksBand`:** Displays 3–4 clear steps (`Call or Email`, `Upfront Estimate`, `Licensed Repair`, `Clean Walkthrough`) with a visual progress bar driven by `IntersectionObserver` / passive scroll progress when motion is allowed, and locked to static `100%` visible state when `prefers-reduced-motion: reduce` is enabled (zero scroll-jacking).
   - **`ServiceAreasMap`:** Responsive `<svg viewBox="0 0 800 500">` depicting the Willamette River and Portland neighborhoods (`aria-hidden="true"` for decorative river geometry) with overlaid or embedded accessible interactive `<Link>`/`<button>` controls matching `ServiceArea.mapPin` coordinates, synchronized with a mobile-friendly neighborhood card list below/beside the map. Every interactive pin has `focus-visible` outline and full `aria-label`.

### 3.5 SEO & JSON-LD Metadata Contract
- Static `<head>` in `index.html` (`<html lang="fa" dir="rtl">`):
  - `<title>` and `<meta name="description">` in Farsi.
  - Open Graph tags (`og:title`, `og:description`, `og:type="website"`, `og:locale="fa_IR"`).
  - `<script type="application/ld+json">` containing `@context: "https://schema.org"`, `@type: "Plumber"`, `inLanguage: "fa"`, Farsi `name`, `telephone`, `email`, `areaServed`, `address` (`PostalAddress`), and `openingHours`.
- Route-level metadata: `useDocumentTitle` hook updates `document.title` (in Farsi) and meta description on `/services/:slug`, `/areas/:slug`, and `*` routes.

### 3.6 Deployment & Bootstrap Config
- **`init.sh`:** Populated in M1 after `package.json` is created to run `npm ci`, typecheck, lint, test, and build cleanly.
- **`.github/workflows/deploy.yml`:** Optional static GitHub Actions workflow using `actions/checkout`, `actions/setup-node`, `npm ci`, `npm run build` with `VITE_BASE_PATH="/${{ github.event.repository.name }}/"`, and `actions/upload-pages-artifact` + `actions/deploy-pages` (triggered on manual dispatch or push to `main` once merged by user).

## 4. Failure Modes & Edge Cases
| Scenario | Expected Behaviour |
|---|---|
| WebGL unsupported (`getContext` returns `null` or throws) | `WaterRipplePortrait` catches/detects `null`, skips `<canvas>` mount, renders static portrait `<img>` with zero console errors or uncaught exceptions. |
| `webglcontextlost` event fires mid-session | Event listener calls `preventDefault()`, cancels `requestAnimationFrame`, disposes shader/program, hides `<canvas>`, and displays static `<img>`. |
| `prefers-reduced-motion: reduce` enabled (or toggled on mid-session) | `WaterRipplePortrait` disables/tears down WebGL ripple; `HowItWorksBand` renders static completed steps without scroll-linked motion; CSS `@media (prefers-reduced-motion: reduce)` disables transitions. |
| Unknown route (`/#/services/bad-slug`, `/#/areas/bad-slug`, `/#/random`) | `ServiceDetailPage`, `AreaDetailPage`, and `*` route render `NotFoundView` with helpful recovery link to `/` and `Call now` CTA; never a blank screen. |
| Subpath deployment (`/<repo>/`) + hard refresh on deep link | `HashRouter` requests `/<repo>/` from GitHub Pages (HTTP `200`), restores exact service/area detail view from `#/...`, and loads all assets via `import.meta.env.BASE_URL`. |
| Narrow mobile viewports (`320px`, `390px`) | Root containers enforce `overflow-x: clip`; masthead, hero finder, SVG map, and cards stack cleanly with `scrollWidth <= innerWidth` and `>= 44px` tap target height/spacing. |
| Uncaught React render error in any component | Top-level `AppErrorBoundary` catches the error and renders a clean fallback card with `"Call now"` (`tel:`) and `"Reload page"` actions. |

## 5. Security & Backward Compatibility
- **Zero backend / zero secrets:** No API keys, tokens, forms posting PII, cookies, or third-party tracking scripts (`has_db: no`, `has_backend: no`).
- **Safe link protocols:** All contact links strictly use static `tel:` and `mailto:` constants from `src/config/site.ts`; zero `dangerouslySetInnerHTML` in React components (JSON-LD lives statically in `index.html`).
- **Placeholder hygiene:** Demo phone number uses the reserved `555-01xx` block (`(503) 555-0148`) and email uses the reserved `.example` TLD (`hello@stillwaterplumbing.example`), clearly marked `isPlaceholder: true`.
- **Compatibility:** Targets evergreen desktop and mobile browsers (Chrome, Firefox, Safari iOS, Edge) with ES2020+ output from Vite.

## 6. Observability & Monitoring Contract
*(Per SDLC v3 rules: M1 has `has_backend: no` and `has_db: no`, so server metrics and backend health endpoints are `N/A`; client-side error boundaries and static build checks apply.)*
- **Metrics:** `N/A` (no backend API or server runtime; `has_backend: no`). Build-time bundle size report (`vite build`) is checked in CI/QA to prevent accidental heavy dependencies.
- **Structured Logs (JSON):**
  - Backend logs: `N/A` (`has_backend: no`).
  - Frontend diagnostics: Non-PII structured diagnostic events emitted via a small `src/utils/telemetry.ts` helper (`{ event, component, webglSupported, reducedMotion }` in dev/test or caught `ErrorBoundary` boundary `componentDidCatch`).
  - **Strict PII & Secret Exclusion Rules:** Never log user selections paired with personal identifiers, never collect/transmit IP addresses, phone inputs, email inputs, cookies, or environment secrets.
- **Health Checks:**
  - Backend `/api/healthz` / `/readyz`: `N/A` (`has_backend: no`).
  - Static Deployment Smoke Check: `vite preview --base /plumbing-spa/` (or GitHub Pages deploy check) verifies HTTP `200` for `/plumbing-spa/`, compiled JS/CSS chunks, and presence of `<script type="application/ld+json">` in `dist/index.html`.

## 7. Alternatives Considered
- **BrowserRouter + `404.html` redirect script vs. `HashRouter`:** Rejected `404.html` redirect hack due to real HTTP `404` responses on refresh and subpath-depth fragility. Recorded in [ADR 0001](./02-adr/0001-github-pages-subpath-routing.md).
- **Three.js / PixiJS vs. custom WebGL1 shader:** Rejected heavy 3D libraries (`>150 KB` gzipped) for a single decorative hero water-ripple. Recorded in [ADR 0002](./02-adr/0002-custom-webgl-shader-and-fallback.md).
- **Multi-page static site generator (Astro/Next export) vs. Vite React SPA:** Retained Vite + React + TypeScript SPA as explicitly specified in `00-intake.md:16` and `01-prd.md` (`plumbing-spa`).

## 8. Implementation Milestones & Engineering Tasks

### Milestone M1: Stillwater Plumbing Static SPA
- **Layer Flags:** `has_db: no`, `has_backend: no`, `has_frontend: yes`

1. [ ] **Scaffold Vite + React + TypeScript + Tailwind + Vitest project & subpath config** — `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `eslint.config.js`, `index.html`, `init.sh`, `.github/workflows/deploy.yml` — layer: `frontend` — test: `npm run build && npm run typecheck && npm run lint`
   - *Deps:* Stage 2b (`02-ui/DESIGN.md`) and Stage 3 (`03-test-plan.md`).
   - *AC:* `vite.config.ts` uses `VITE_BASE_PATH || '/plumbing-spa/'` for build; `index.html` sets `<html lang="fa" dir="rtl">`, loads bundled Persian font (`Vazirmatn`), and contains Farsi SEO meta, `og:locale="fa_IR"`, and `LocalBusiness` (`Plumber`) JSON-LD; `init.sh` runs install/verify cleanly.
2. [ ] **Author typed Farsi domain data, placeholder config, and local hero portrait asset** — `src/config/site.ts`, `src/data/services.ts`, `src/data/areas.ts`, `src/data/reviews.ts`, `src/data/stats.ts`, `src/data/processSteps.ts`, `src/assets/hero-portrait.*` — layer: `frontend` — test: `src/data/__tests__/dataIntegrity.test.ts` (unique slugs, valid cross-references, Farsi copy presence, `isPlaceholder: true` markers)
   - *Deps:* Task 1.
   - *AC:* All service/area slugs are unique ASCII kebab-case; all UI display strings are Farsi; every `featuredServiceSlugs` entry resolves to a valid service; `siteConfig` uses safe fictional `555-01xx` and `.example` placeholders.
3. [ ] **Implement `AppErrorBoundary`, `HashRouter` route shell, `SiteLayout`, and sticky `Masthead` with mega-menus & mobile drawer** — `src/App.tsx`, `src/main.tsx`, `src/components/common/AppErrorBoundary.tsx`, `src/components/layout/SiteLayout.tsx`, `src/components/layout/Masthead.tsx`, `src/components/layout/Footer.tsx`, `src/hooks/useDocumentTitle.ts` — layer: `frontend` — test: `src/components/layout/__tests__/Masthead.test.tsx` (mega-menu open/close, Esc handling, item navigation, mobile drawer, `tel:` CTA)
   - *Deps:* Task 2.
   - *AC:* Sticky header renders `"Call now"` `tel:` pill on all viewports; mega-menus navigate to `/services/:slug` and `/areas/:slug` and close on selection/`Escape`.
4. [ ] **Implement `HeroSection`, `WaterRipplePortrait` (WebGL1 + fallbacks), and `ServiceAreaFinder`** — `src/components/home/HeroSection.tsx`, `src/components/home/WaterRipplePortrait.tsx`, `src/components/home/ServiceAreaFinder.tsx` — layer: `frontend` — test: `src/components/home/__tests__/WaterRipplePortrait.test.tsx`, `src/components/home/__tests__/ServiceAreaFinder.test.tsx`
   - *Deps:* Task 3.
   - *AC:* Pine-green (`#163c36`) hero surface renders portrait, finder, `tel:`, and `mailto:` CTAs; reduced-motion and null-WebGL / `webglcontextlost` fall back cleanly to static `<img>` with zero errors; finder routes to matching service/area detail view.
5. [ ] **Implement home bands (`StatsRow`, `ServicesExplorer`, `HowItWorksBand`, `ServiceAreasMap`, `ReviewsBand`, `ClosingCtaBand`)** — `src/components/home/StatsRow.tsx`, `src/components/home/ServicesExplorer.tsx`, `src/components/home/HowItWorksBand.tsx`, `src/components/home/ServiceAreasMap.tsx`, `src/components/home/ReviewsBand.tsx`, `src/components/home/ClosingCtaBand.tsx`, `src/pages/HomePage.tsx` — layer: `frontend` — test: `src/components/home/__tests__/ServicesExplorer.test.tsx`, `src/components/home/__tests__/ServiceAreasMap.test.tsx`, `src/components/home/__tests__/HowItWorksBand.test.tsx`
   - *Deps:* Task 4.
   - *AC:* Services filter updates visible cards; SVG river map pins and area list support keyboard `Tab` + `Enter`/`Space` with visible focus and descriptive `aria-label`; reduced-motion disables scroll-linked animation on `HowItWorksBand`.
6. [ ] **Implement `ServiceDetailPage`, `AreaDetailPage`, and `NotFoundView`** — `src/pages/ServiceDetailPage.tsx`, `src/pages/AreaDetailPage.tsx`, `src/pages/NotFoundView.tsx` — layer: `frontend` — test: `src/pages/__tests__/DetailRoutes.test.tsx`
   - *Deps:* Task 3, Task 5.
   - *AC:* Valid service/area slugs render full scope, coverage, and `tel:`/`mailto:` CTAs plus return links; unknown slugs and invalid routes render `NotFoundView` with link back to `/`.
7. [ ] **Verify subpath production bundle (`dist/`) and RTL mobile responsiveness (`320px`, `390px`, `768px`, `1280px`)** — `tests/` / verification script — layer: `frontend` — test: `npm run build` + `vite preview --base /plumbing-spa/` asset/JSON-LD check + RTL (`dir="rtl"`, `lang="fa"`) & viewport layout check
   - *Deps:* Task 6.
   - *AC:* Zero root-relative `/assets/...` references in `dist/index.html`; `<html lang="fa" dir="rtl">`, Farsi copy, JSON-LD, and `og:locale="fa_IR"` verified in `dist/index.html`; phone numbers remain `dir="ltr"`-isolated; zero horizontal overflow (`scrollWidth <= innerWidth`) across `320px` and `390px` viewports in RTL.

## 9. Open Questions
- [ ] `[PENDING HUMAN DECISION]` **Business Identity & Contact Details (non-blocking for M1 demo):** Confirm when ready to replace the clearly marked fictional **Stillwater Plumbing** placeholder config (`src/config/site.ts`, `src/data/reviews.ts`, `index.html` JSON-LD) with the real client business name, phone number, email, license number, and Portland coverage list before production go-live.

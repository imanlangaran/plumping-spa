# Stage 2b UI Specification — `plumbing-spa` (`لوله‌کشی آبِ آرام`)

- **Status:** Approved (Autonomous SDLC v3 Pipeline)
- **Author:** Pixel (`ui-designer`)
- **Language & Direction:** Farsi (Persian) / RTL (`<html lang="fa" dir="rtl">`)
- **Related Docs:**
  - [DESIGN.md](./DESIGN.md) — Normative tokens (`colors`, `typography`, `spacing`, `rounded`, `motion`, `components`)
  - [Prototype Index](./prototype/index.html) — Clickable offline HTML prototype (Farsi RTL)
  - [Tech Spec](../02-tech-spec.md)
  - [PRD](../01-prd.md)

## 1. Screen & State Inventory

| Screen / Component | Route / File | Prototype Link | Key States Covered |
|---|---|---|---|
| **Home Page (`صفحه اصلی`)** | `#/` | [prototype/index.html](./prototype/index.html) | Hero with WebGL1 water-ripple + static portrait fallback, Service/Area finder (valid, area-only, empty validation hint), Stats row, Services Explorer category tabs, How It Works scroll-progress + reduced-motion static state, Willamette River SVG map + synchronized neighborhood cards, Reviews (`isPlaceholder: true`), Closing CTA, Footer |
| **Service Detail (`جزئیات خدمت`)** | `#/services/:slug` | [prototype/service-detail.html](./prototype/service-detail.html) | Valid service scope, response estimate, included checklist, common symptoms, optional highlighted area (`?area=...`), direct `tel:`/`mailto:` CTAs, back-to-home link |
| **Area Detail (`جزئیات محله`)** | `#/areas/:slug` | [prototype/area-detail.html](./prototype/area-detail.html) | Neighborhood summary, arrival window, `dir="ltr"` ZIP codes, landmarks, featured services linking to `#/services/:slug`, direct `tel:`/`mailto:` CTAs |
| **Not Found (`صفحه یافت نشد`)** | `*` / unknown slug | [prototype/not-found.html](./prototype/not-found.html) | Contextual Farsi recovery message, home button, direct `tel:`/`mailto:` CTAs |
| **Masthead Mega-Menus & Mobile Drawer** | Global `Masthead` | Embedded in all prototype pages | `خدمات` & `محدوده خدمات` mega-menus (`aria-expanded`, `aria-controls`, `Escape` closes and returns focus, click-outside closes), `<768px` slide-down drawer, always-visible `"تماس فوری"` `tel:` pill |
| **Error Boundary Fallback** | `AppErrorBoundary` | Documented in [DESIGN.md](./DESIGN.md) | Friendly Farsi fallback card with `"تماس فوری"` (`tel:`) and `"بارگذاری مجدد صفحه"` actions |

## 2. Responsive Breakpoints & RTL Rules

| Viewport | Layout Behavior | Overflow & Tap Target Guardrails |
|---|---|---|
| **`320px`** (Compact Mobile) | Single-column flow; sticky masthead displays compact brand + `"تماس فوری"` pill (`>= 44px` height) + menu toggle (`44x44px`). Hero finder selects stack vertically. Stats row renders in 2 compact columns (`12px` gap). | `overflow-x: clip` on root wrappers; `scrollWidth <= innerWidth` (`0px` horizontal scroll). Zero truncated buttons or clipped Farsi headlines. |
| **`390px`** (Standard Mobile) | Single-column hero (text/finder above portrait); Services Explorer filter chips wrap cleanly without horizontal scroll; SVG river map scales fluidly above synchronized neighborhood cards. | `16px` inline padding; every link, tab, select, and map control has `min-height: 44px`. |
| **`768px`** (Tablet) | 2-column services grid and 2-column reviews grid; hero finder arranges selects in a single row; SVG river map and neighborhood list sit side-by-side (`1.15fr / 0.85fr`). | Logical CSS spacing (`ms-*`, `me-*`, `ps-*`, `pe-*`) keeps symmetry in RTL. |
| **`1280px`** (Desktop) | Centered `1200px` max container; split RTL hero (`text + finder` on inline-start/right, `WaterRipplePortrait` on inline-end/left); 3-column services grid; full masthead mega-menus. | Inline-start alignment (`text-start`) preserves clean Persian reading lines (`< 65ch`). |

### Mandatory Farsi + RTL Implementation Rules
1. `<html lang="fa" dir="rtl">` in `index.html` and all prototype files.
2. **Self-hosted Font:** Bundle `@fontsource/vazirmatn` (400, 500, 600, 700, 800) in the Vite app with `'Vazirmatn', Tahoma, sans-serif` fallback. Zero external CDN font calls.
3. **Bidi Isolation:** Every phone number (`(503) 555-0148`), email (`hello@stillwaterplumbing.example`), and ZIP code (`97214`) inside Farsi prose MUST be wrapped in `<span dir="ltr">` (`unicode-bidi: isolate`).
4. **Directional Icons:** Any directional chevron/arrow SVG uses `rtl:rotate-180` (CSS `transform: scaleX(-1)` or `rotate(180deg)` in `[dir="rtl"]`).
5. **ASCII Slugs:** Keep `#/services/:slug` and `#/areas/:slug` strictly ASCII kebab-case (`emergency-leak`, `hawthorne-se`).

## 3. Accessibility & State Matrix

- **Contrast (`>= 4.5:1`):** Pine-green `#163C36` hero with `#FFFFFF` (`12.1:1`) and `#DCE9E4` (`9.5:1`); warm-brass `#F2B63D` call pill with `#0F2925` ink (`8.2:1`); light `#FFFFFF`/`#F7F9F8` surfaces with `#102622` (`15.4:1`) and `#415954` (`7.2:1`).
- **Keyboard Navigation:**
  - Skip-to-content link (`پرش به محتوای اصلی`) is the first focusable element.
  - Mega-menu triggers expose `aria-expanded` and `aria-controls`; pressing `Escape` closes the active panel and returns focus to its trigger button.
  - Services Explorer category filters use `role="tablist"` / `role="tab"` with `aria-selected` (or `aria-pressed`) and update visible cards synchronously.
  - Willamette River SVG map pins are real `<a href="#/areas/...">` or `<button>` elements with descriptive Farsi `aria-label` (including neighborhood name + arrival window), keyboard `Tab` + `Enter`/`Space` activation, and visible `focus-visible` rings (`3px solid #F2B63D`).
- **Reduced Motion & WebGL Fallback:**
  - Under `prefers-reduced-motion: reduce`, WebGL1 `<canvas>` is not mounted (or torn down immediately on media-query change), `HowItWorksBand` renders all 4 steps in a static `100%` complete state, and CSS transitions collapse to `0.01ms`.
  - Under missing WebGL (`getContext('webgl') === null`) or `webglcontextlost`, `WaterRipplePortrait` falls back cleanly to the baseline `<img>` with zero console errors.
- **Empty / Error States:**
  - Submitting `ServiceAreaFinder` with both selects empty keeps focus on the first select and reveals a polite Farsi `role="status"` guidance message.
  - Navigating to an unknown service/area slug or unknown hash route renders `NotFoundView` with recovery actions.

## 4. Placeholder Hygiene

All demo business details are fictional and clearly marked as placeholders (`نسخه نمایشی` / `isPlaceholder: true`) for easy single-file replacement:
- **Business Name:** `لوله‌کشی آبِ آرام` (Stillwater Plumbing — Demo)
- **Phone:** `(503) 555-0148` (`tel:+15035550148`)
- **Email:** `hello@stillwaterplumbing.example` (`mailto:hello@stillwaterplumbing.example`)
- **License & Address:** `پروانه کسب نمونه (OR CCB #000000)` / `۱۴۲۰ بلوار هاوثورن، پورتلند (آدرس نمایشی)`

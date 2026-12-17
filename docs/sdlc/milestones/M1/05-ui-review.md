# Stage 5c UI & Accessibility Review — `plumbing-spa` (`M1`)

- **Milestone:** `M1`
- **Branch / Commit Reviewed:** `feature/plumbing-spa-M1` (`91d36df`, Stage 4c implementation + Stage 5a round-2 fixes)
- **Reviewer:** Pixel (`ui-designer`)
- **Related Specs & Reports:**
  - [Design System](../../02-ui/DESIGN.md)
  - [UI Spec](../../02-ui/README.md)
  - [Prototype Index](../../02-ui/prototype/index.html)
  - [Stage 4c Implementation Report](./M1-04c-impl-report.md)
  - [Stage 5a Code Review](./05-code-review.md)

## Verdict & Checks Run

- **`ui_verdict`: `approved`** (`0` Blocker/Critical/Major visual, RTL, or accessibility defects; `2` non-blocking Minor notes `[m1]`–`[m2]`, `1` Nit `[n1]`).
- **Automated & Live Browser Verification (Observed on `feature/plumbing-spa-M1`):**
  - `npm run typecheck`, `npm run lint`, `npm test` (`9` files, `20` tests), and `npm run build` → **Pass**.
  - Live `vite preview --base /plumbing-spa/ --port 4173` inspected in `openbot_browser`:
    - **Document & Font Parity:** `<html lang="fa" dir="rtl">`, computed `fontFamily: "Vazirmatn, Tahoma, sans-serif"`, `10` self-hosted `@fontsource/vazirmatn` font faces loaded, `heroBg: rgb(22, 60, 54)` (`#163C36`), `imgComplete: true`, `hasCanvas: true` (when motion allowed), zero runtime console errors.
    - **Responsive Overflow & Tap Targets:** Verified `scrollWidth <= innerWidth` (`0px` horizontal overflow) across `1280px`, `768px`, `390px`, and `320px`. At `320px`, `Masthead` brand (`width: 107.5px`), `"تماس فوری"` (`width: 105.5px`, `height: 44px`), and mobile menu button (`44x44px`) sit cleanly in one row without clipping.
    - **Reduced Motion (`prefers-reduced-motion: reduce`):** Emulated `reducedMotion: true` in browser → `WaterRipplePortrait` omitted `<canvas>` (`hasCanvasInReducedMotion: false`), `HowItWorksBand` locked to `data-reduced-motion="true"` with `transform: scaleX(1)`.
    - **Deep Links & Fallbacks:** Verified `#/services/emergency-leak?area=hawthorne-se` (selected area highlight), `#/areas/pearl-nw` (`dir="ltr"` ZIP codes `97209, 97210`), and `#/services/bad-slug` (`NotFoundView` recovery card).
  - `02-ui/DESIGN.md` was unchanged since Stage 2b (`npx @google/design.md lint`: `0` errors, `0` warnings).

## Prototype & `DESIGN.md` Parity Checklist

| Criterion | Status | Evidence |
|---|---|---|
| Farsi (`lang="fa"`) + RTL (`dir="rtl"`) root & copy | Pass | `index.html:2`, `src/data/*.ts`, `src/config/site.ts` |
| Self-hosted `Vazirmatn` font (`0` external CDN links) | Pass | `src/main.tsx:3-7`, `10` loaded fonts in preview |
| Logical CSS utilities & `rtl:rotate-180` icon mirroring | Pass | `Masthead.tsx`, `ServicesExplorer.tsx`, `ServiceDetailPage.tsx`, `AreaDetailPage.tsx` |
| `dir="ltr"` bidi isolation on phone, email, ZIP codes | Pass | `.bidi-ltr` in `src/index.css:45-49` applied in `SiteLayout`, `HeroSection`, `Masthead`, `Footer`, `ServiceAreasMap`, `AreaDetailPage`, `NotFoundView` |
| Pine-green `#163C36` hero & `#F2B63D` / `#0F2925` CTA contrast | Pass | Matches `02-ui/DESIGN.md` tokens (`>= 4.5:1` WCAG AA) |
| Responsive `320px` / `390px` / `768px` / `1280px` layout | Pass | `0px` horizontal overflow in live browser at all 4 widths |
| WebGL1 fallback & reduced-motion compliance | Pass | Static `<img>` baseline, `reducedMotion: true` omits `<canvas>` and sets `HowItWorksBand` to `scaleX(1)` |
| Placeholder hygiene (`isPlaceholder: true`) | Pass | `(503) 555-0148`, `hello@stillwaterplumbing.example`, and demo notices labeled clearly |

## Non-Blocking Notes (Post-M1 Polish)

1. **`[m1]` `[layer: frontend]` (`src/components/home/ServiceAreasMap.tsx:26-123`, `320px` viewport):** On ultra-narrow `320px` screens (`305px` inner width), `aspect-[8/5]` gives `~190px` map height while pins enforce `min-h-[44px]`, creating a slight `4px` vertical overlap between adjacent pin pairs (`هاوثورن`/`سِل‌وود` and `پِرل`/`سنت‌جانز`). At `390px`, `768px`, and `1280px`, `0` pins overlap (`pinOverlaps: []`), and the full synchronized neighborhood card list sits directly below on mobile. Consider `min-h-[240px] sm:min-h-0` on the map container in a future polish pass.
2. **`[m2]` `[layer: frontend]` (`src/components/home/ReviewsBand.tsx:29`):** Decorative 5-star icons use `text-accent` (`#F2B63D`) on white cards (`#FFFFFF`). Non-blocking because icons have `aria-hidden="true"` inside an `aria-label` container; using a deeper amber for white-surface icons would raise non-text contrast.
3. **`[n1]` `[layer: frontend]` (`src/components/layout/Footer.tsx:39-55`):** Quick-route links in the footer (`h: 22px`) could use `inline-flex items-center min-h-[44px]` for more generous mobile tap spacing.

## Next Step

- Route via [M1-06-to-qa-engineer.md](../../handoffs/M1-06-to-qa-engineer.md) to `qa-engineer` (Quinn) for Stage 6 QA verification (`auto_dispatch: true`).

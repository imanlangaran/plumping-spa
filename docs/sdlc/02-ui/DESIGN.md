---
version: alpha
name: Stillwater Plumbing Farsi RTL Design System
description: High-trust pine-green and warm-brass local plumbing service UI system in Farsi (Persian) with full RTL layout, accessible SVG river map, and WebGL1 water-ripple progressive enhancement.
---

# Stillwater Plumbing (`لوله‌کشی آبِ آرام`) — Design System

## Overview

This design system defines the visual identity, RTL layout architecture, typography, motion rules, and component tokens for the **Stillwater Plumbing (`لوله‌کشی آبِ آرام`)** local service single-page application.

- **Language & Direction:** Entirely in **Farsi (Persian)** (`<html lang="fa" dir="rtl">`), with `dir="ltr"` isolation strictly applied to phone numbers, email addresses, and postal codes.
- **Visual Direction:** Grounded in Oregon pine-green (`#163C36`), porcelain mist neutrals (`#F7F9F8`), and warm brass (`#F2B63D`) accents that signal reliability, clean water, and urgent availability without generic template clutter.
- **Memorable Signature:** A pine-green (`#163C36`) hero anchored by a locally bundled portrait with an optional WebGL1 pointer water-ripple shader (`prefers-reduced-motion: reduce` disables all canvas animation) paired with an interactive Willamette River neighborhood SVG map.
- **Placeholder Transparency:** All demo business names, phone numbers (`(503) 555-0148`), emails (`hello@stillwaterplumbing.example`), license identifiers, and customer reviews are marked as demo placeholders (`isPlaceholder: true`) for single-file replacement.

## Colors

The palette balances deep pine-green authority (`#163C36`) with crisp white and mist surfaces (`#FFFFFF`, `#F7F9F8`), high-contrast pine charcoal text (`#102622`), and a single warm-brass conversion accent (`#F2B63D`) reserved for urgent call CTAs. Every interactive foreground/background pair meets or exceeds WCAG 2.1 AA (`>= 4.5:1`).

```yaml
colors:
  primary: "#163C36"
  on-primary: "#FFFFFF"
  primary-hover: "#1E4F47"
  primary-deep: "#0F2925"
  secondary: "#2A7B76"
  on-secondary: "#FFFFFF"
  accent: "#F2B63D"
  accent-hover: "#E0A42B"
  on-accent: "#0F2925"
  surface: "#F7F9F8"
  surface-card: "#FFFFFF"
  surface-tint: "#EBF1EE"
  on-surface: "#102622"
  on-surface-muted: "#415954"
  on-hero-muted: "#DCE9E4"
  border: "#C9D8D3"
  border-dark: "#2A5850"
  error: "#B42318"
  on-error: "#FFFFFF"
  error-surface: "#FEF3F2"
  on-error-surface: "#912018"
```

## Typography

Persian typography uses self-hosted **Vazirmatn** (`@fontsource/vazirmatn` in the Vite build; local system fallback `'Vazirmatn', Tahoma, sans-serif` in static prototypes with zero external CDN requests).

- **RTL Line Height & Measure:** Farsi glyph ascenders, descenders, and diacritics require generous line heights (`1.65`–`1.75` for body copy, `1.25`–`1.35` for display headings) and zero `text-transform: uppercase` rules.
- **Numeral & Bidi Discipline:** Use Persian numerals in Farsi prose and wrap Latin phone numbers, emails, and ZIP codes in `<span dir="ltr">` (`unicode-bidi: isolate`) so punctuation and digits never reverse.

```yaml
typography:
  headline-display:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: 0em
  headline-lg:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: 0em
  headline-md:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0em
  body-md:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-lg:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  label-md:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  label-sm:
    fontFamily: "Vazirmatn, Tahoma, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
```

## Layout

The layout is mobile-first, RTL-native (`dir="rtl"`), and built on a centered container (`max-width: 1200px` on desktop) with `overflow-x: clip` on root wrappers so `320px` and `390px` viewports maintain `0px` horizontal overflow (`scrollWidth <= innerWidth`).

- **Logical CSS Properties Only:** Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `rounded-s-*`, and `rounded-e-*`. Avoid physical `left`/`right`/`ml`/`mr` utilities.
- **Responsive Breakpoints:**
  - `320px` (compact mobile): Single-column stack, compact sticky masthead (brand + `تماس فوری` pill + drawer toggle), full-width buttons (`>= 44px` height).
  - `390px` (standard mobile): Single-column stack with `16px` inline gutter, 2-column stats grid, stacked map + neighborhood list.
  - `768px` (tablet): 2-column service grid, inline hero finder bar, side-by-side map and neighborhood list.
  - `1280px` (desktop): Split RTL hero (text & finder at inline-start, water-ripple portrait at inline-end), 3-column services grid, full masthead mega-menus.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter-mobile: 16px
  gutter-desktop: 32px
  tap-target-min: 44px
```

## Elevation & Depth

Visual hierarchy relies on **tonal surface shifts** (`#F7F9F8` page background, `#FFFFFF` cards, `#EBF1EE` tinted bands, and `#163C36` pine-green anchor sections) paired with crisp `1px` borders (`#C9D8D3`). Floating mega-menus and mobile drawers use a restrained pine-tinted drop shadow (`0 16px 40px rgba(15, 41, 37, 0.14)`) rather than heavy blur or glassmorphism.

## Shapes

Corners follow a pragmatic architectural scale: rounded `9999px` pills for primary conversion CTAs and filter chips, `16px` for feature cards and portrait frames, and `10px` for form inputs and select controls so touch targets remain easy to scan on mobile.

```yaml
rounded:
  sm: 8px
  md: 10px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion reinforces physical cause-and-effect without distracting homeowners dealing with urgent leaks:

- **Hero Water-Ripple Shader:** Custom WebGL1 fragment shader reacts smoothly to pointer movement over the portrait and automatically pauses `requestAnimationFrame` once ripples decay. When `prefers-reduced-motion: reduce` is enabled or WebGL is unavailable, `<canvas>` is omitted and only the crisp static `<img>` renders.
- **Process Progress Band (`مراحل انجام کار`):** Passive scroll-linked progress indicator advances across the 4 steps when motion is allowed, and locks to a static `100%` visible state under `prefers-reduced-motion: reduce`.
- **Directional Icon Mirroring:** Forward/back chevrons and arrows apply `rtl:rotate-180` so navigation direction aligns with RTL reading flow.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, reassuring, plainspoken Farsi (`اطمینان‌بخش، شفاف و بدون اغراق`). Avoid hyperbolic sales slogans or robotic machine-translated phrasing.
- **Action labels:** Use clear verb phrases naming the outcome (`تماس فوری`, `ارسال ایمیل`, `بررسی پوشش و جزئیات`, `بازگشت به صفحه اصلی`).
- **Placeholder transparency:** Surface a subtle, honest demo notice (`نسخه نمایشی — اطلاعات تماس و نظرات نمونه هستند`) in the footer and config-backed blocks so reviewers know contact details are placeholders.
- **Empty, error, and fallback states:** Unknown routes (`#/services/bad-slug`, `#/areas/bad-slug`, `*`) explain in Farsi that the requested page was not found and offer immediate `"تماس فوری"` and `"بازگشت به صفحه اصلی"` actions. Empty finder submissions announce an inline `role="status"` hint asking the visitor to pick at least one service or neighborhood.
- **Bidi formatting:** Keep phone numbers `(503) 555-0148`, email addresses `hello@stillwaterplumbing.example`, and postal codes wrapped in `dir="ltr"` spans inside Farsi sentences.

## Components

Interactive prototype templates live in `@prototype/index.html`, `@prototype/service-detail.html`, `@prototype/area-detail.html`, and `@prototype/not-found.html`.

```yaml
components:
  cta-call-pill:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
    height: "{spacing.tap-target-min}"
  cta-call-pill-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
    height: "{spacing.tap-target-min}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
  button-secondary-hero:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
    height: "{spacing.tap-target-min}"
  button-secondary-light:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
    height: "{spacing.tap-target-min}"
  masthead-bar:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    padding: "{spacing.md}"
  hero-surface:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.headline-display}"
    padding: "{spacing.2xl}"
  hero-subcopy:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-hero-muted}"
    typography: "{typography.body-lg}"
  finder-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  select-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.tap-target-min}"
  service-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  service-card-meta:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  filter-chip:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
    height: "{spacing.tap-target-min}"
  filter-chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
    height: "{spacing.tap-target-min}"
  map-pin-button:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
    height: "{spacing.tap-target-min}"
  badge-placeholder:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-hero-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  error-banner:
    backgroundColor: "{colors.error-surface}"
    textColor: "{colors.on-error-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  error-cta:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.md}"
  headline-section:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-lg}"
    padding: "{spacing.xl}"
  footer-bar:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.2xl}"
  footer-divider-note:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.on-hero-muted}"
    typography: "{typography.body-sm}"
    padding: "{spacing.gutter-desktop}"
  mobile-wrapper:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    padding: "{spacing.gutter-mobile}"
    rounded: "{rounded.sm}"
  hairline-divider-light:
    backgroundColor: "{colors.border}"
    height: 1px
  hairline-divider-dark:
    backgroundColor: "{colors.border-dark}"
    height: 1px
```

## Do's and Don'ts

- **Do** set `<html lang="fa" dir="rtl">` at the document root and keep all visible labels, headings, ARIA attributes, and JSON-LD in natural Farsi.
- **Do** wrap every phone number, email address, and postal code in `<span dir="ltr">` inside RTL text.
- **Do** use logical Tailwind utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) and `rtl:rotate-180` on directional arrows/chevrons.
- **Do** keep URL route slugs in clean ASCII kebab-case (`#/services/:slug`, `#/areas/:slug`).
- **Do** guarantee `>= 44px` minimum height on all touch targets and `0px` horizontal overflow (`scrollWidth <= innerWidth`) at `320px` and `390px`.
- **Don't** fetch Google Fonts or external scripts at runtime in production or prototype HTML; bundle `@fontsource/vazirmatn` locally in Vite and use clean local fallbacks in static prototypes.
- **Don't** render WebGL `<canvas>` ripple animations when `prefers-reduced-motion: reduce` is active or when WebGL context creation fails.
- **Don't** use `text-transform: uppercase` or tight negative letter-spacing on Persian text, as it breaks glyph connectivity.

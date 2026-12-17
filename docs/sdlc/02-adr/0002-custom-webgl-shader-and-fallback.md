# 0002. Custom WebGL Water-Ripple Shader and Graceful Fallback

- **Status:** Accepted
- **Date:** 2026-12-17
- **Deciders:** Orion (Architect)

## Context
The Stage 1 PRD (`US-1.2`, [01-prd.md](../01-prd.md)) requires a pine-green (`#163c36`) hero section featuring a portrait visual with an interactive WebGL water-ripple effect, while guaranteeing:
1. Graceful degradation to a static portrait when WebGL is unavailable or context is lost.
2. Zero ripple animation or forced motion when `prefers-reduced-motion: reduce` is enabled.
3. Fast initial load on mobile networks and clean operation under GitHub Pages subpath hosting.

## Decision Drivers
- **Bundle size & performance:** Keep initial JS payload small for mobile homeowners on cellular connections.
- **Zero CORS / subpath asset tainting:** WebGL `texImage2D` must never fail with `SecurityError` or missing asset paths.
- **Strict accessibility & error resilience:** Reduced-motion users and headless/non-WebGL browsers must never see broken canvases or uncaught exceptions.
- **Testability:** Component tests under `jsdom` (which lacks a real WebGL driver) must cleanly exercise both fallback and capability-detection paths.

## Options Considered

### Option 1: Lightweight Custom WebGL1 Fragment-Shader Hook/Component + Local Bundled Portrait Asset
Implement a small, self-contained `WaterRipplePortrait` React component (`~120–160` LOC) using a native WebGL1 (`canvas.getContext('webgl')`) quad + fragment shader for pointer-driven ripple displacement, backed by a locally bundled portrait asset (`import` via Vite) and a standard `<img>` fallback.

- **Pros:**
  - Zero third-party 3D/canvas runtime dependencies (saves `~150–600 KB` minified JS compared to Three.js or PixiJS).
  - Local ES-imported portrait asset is same-origin, eliminating CORS tainting on `texImage2D` and resolving reliably under any subpath.
  - Full control over `matchMedia('(prefers-reduced-motion: reduce)')` listener, `webglcontextlost` handling, and `requestAnimationFrame` cleanup.
- **Cons:**
  - Requires writing and unit-testing ~150 lines of WebGL shader setup and cleanup code directly.

### Option 2: Three.js / PixiJS Canvas Library
Bundle Three.js or PixiJS to render a displaced plane mesh over the portrait texture.

- **Pros:**
  - High-level scene/shader abstractions out of the box.
- **Cons:**
  - Disproportionate bundle weight (`>150 KB` gzipped) for a single decorative hero portrait ripple.
  - Harder to mock/dispose cleanly in `jsdom` unit tests and more moving parts for a low-risk brochure SPA.

### Option 3: CSS/SVG Filter Displacement Only (No WebGL)
Skip WebGL and use CSS transforms or SVG `<feTurbulence>` / `<feDisplacementMap>` animations.

- **Pros:**
  - No WebGL context management required.
- **Cons:**
  - Does not satisfy the explicit WebGL water-ripple requirement in `00-intake.md` and `01-prd.md` (`US-1.2`), and SVG displacement filters often drop frames on mobile Safari/Chrome.

## Decision
Choose **Option 1: Lightweight Custom WebGL1 Shader Component + Local Bundled Portrait Asset**.

Specifically:
1. Render a baseline `<img>` element with the local bundled hero portrait so the portrait is immediately visible (`LCP`-friendly) and accessible (`alt` text) even before WebGL initializes.
2. Progressive-enhance with a `<canvas aria-hidden="true">` overlay only when:
   - `prefers-reduced-motion: reduce` is `false` (evaluated initially and subscribed via `MediaQueryList.addEventListener('change', ...)`), AND
   - `canvas.getContext('webgl') || canvas.getContext('experimental-webgl')` succeeds without throwing, AND
   - the local portrait image loads cleanly (`complete && naturalWidth > 0`).
3. On pointer/touch movement inside the hero portrait bounds, feed normalized ripple coordinates and timestamps into uniform arrays (`u_ripples` / `u_time`) and fade ripples out cleanly so the `requestAnimationFrame` loop pauses when idle.
4. On `webglcontextlost`, reduced-motion toggle, or any shader compile/link failure, unmount/hide the `<canvas>`, release `gl` buffers/program, and show only the static `<img>` with zero user-facing errors.

## Consequences
- **Positive:** Minimal bundle footprint, deterministic `jsdom` testability, zero external CORS dependencies, and seamless fallback on reduced-motion or non-WebGL browsers.
- **Negative / Trade-offs:** Shader uniform limits (for example, up to 4 concurrent ripples) must be kept simple in GLSL ES 1.00 for universal mobile GPU compatibility.
- **Follow-ups:** `02-tech-spec.md` specifies the exact component props, fallback states, and required Vitest unit tests (`reduced-motion`, missing WebGL context, and `webglcontextlost`).

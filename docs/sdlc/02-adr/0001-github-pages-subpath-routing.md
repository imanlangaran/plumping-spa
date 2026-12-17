# 0001. GitHub Pages Subpath Routing Strategy

- **Status:** Accepted
- **Date:** 2026-12-17
- **Deciders:** Orion (Architect), per Stage 1 PRD `[TECHNICAL — FOR ARCHITECT]` delegation

## Context
`plumbing-spa` is a static, frontend-only single-page application (`has_db: no`, `has_backend: no`, `has_frontend: yes`) deployed to GitHub Pages under a project repository subpath (for example, `https://<username>.github.io/plumbing-spa/`).

Per [01-prd.md](../01-prd.md) (`US-4.2`), the application must:
1. Load all JavaScript, CSS, SVG, and image assets with HTTP `200` under the subpath without broken root-relative `/assets/...` paths.
2. Support direct navigation and browser refresh on Service Detail (`/services/:slug`) and Area Detail (`/areas/:slug`) deep links on GitHub Pages without serving a dead 404 page.
3. Expose `LocalBusiness` (`Plumber`) JSON-LD structured data and Open Graph metadata in the built HTML document.

GitHub Pages serves static files only and does not support custom server-side URL rewrites (`try_files` / fallback to `index.html`).

## Decision Drivers
- **Zero-404 deep-link reload reliability** on GitHub Pages without server-side rewrites.
- **Asset path predictability** regardless of active client route depth.
- **Low operational and build complexity** for a static local-business brochure SPA.
- **Portability** across both `vite preview` subpath testing and GitHub Pages hosting.

## Options Considered

### Option 1: Hash Routing (`HashRouter`) + Configurable Vite `base` Path
Use React Router's `HashRouter` so client routes live in the URL fragment (`https://<user>.github.io/plumbing-spa/#/services/drain-cleaning`), combined with Vite `base` configured via `VITE_BASE_PATH` (defaulting to `'/plumbing-spa/'` in production builds and `'/'` in `vite dev`).

- **Pros:**
  - Every browser page load or hard refresh requests the subpath root (`GET /plumbing-spa/`), returning HTTP `200` directly from GitHub Pages with zero `404` status codes or redirect flash.
  - Asset paths resolved through `import.meta.env.BASE_URL` or ES module imports never break on nested route views because the browser's document path remains `/plumbing-spa/`.
  - Works identically across GitHub Pages, `vite preview`, and any static file server without repository-depth coupling (`pathSegmentsToKeep`).
  - Root `index.html` retains full static `LocalBusiness` JSON-LD and Open Graph tags for search crawlers.
- **Cons:**
  - URLs contain a `#/` segment (e.g., `/plumbing-spa/#/areas/hawthorne-se`).
  - Sub-view URLs are not individually crawled as separate HTML documents by non-JS crawlers (acceptable because the single landing document contains the full business identity, services overview, and JSON-LD).

### Option 2: History API (`BrowserRouter` + `basename`) + `404.html` Redirect Hack
Use `BrowserRouter` with `basename={import.meta.env.BASE_URL}` plus a custom `public/404.html` redirect script (`spa-github-pages` pattern) that encodes the path into a query string and restores it via `window.history.replaceState` in `index.html`.

- **Pros:**
  - Clean path URLs without `#/`.
- **Cons:**
  - Every deep-link reload or shared URL returns an actual HTTP `404` from GitHub Pages CDN before JS executes, causing noisy network/console errors and potential crawler soft-404 issues.
  - Tightly couples `404.html` `pathSegmentsToKeep` to the exact subpath depth (breaking if deployed to a custom domain vs. project subpath).
  - Requires custom inline `<script>` tags in both `index.html` and `404.html`, increasing CSP/maintenance surface and behaving differently under local `vite preview` unless replicated.

## Decision
Choose **Option 1: Hash Routing (`HashRouter`) + Configurable Vite `base` (`VITE_BASE_PATH`)**.

Specifically:
1. Configure `vite.config.ts` with `base: command === 'serve' ? '/' : (process.env.VITE_BASE_PATH || '/plumbing-spa/')`.
2. Use `HashRouter` from `react-router-dom` with routes `/`, `/services/:slug`, `/areas/:slug`, and a `*` catch-all rendering an in-app `NotFoundView`.
3. Reference all static assets either via Vite ES imports (`import ... from '../assets/...'`) or `${import.meta.env.BASE_URL}...` so zero root-relative `/assets/...` paths are emitted.
4. Keep static SEO metadata and `LocalBusiness` (`Plumber`) JSON-LD directly in `index.html`, supplemented by dynamic `document.title` and meta description updates on detail routes.

## Consequences
- **Positive:** Deep links to services and areas survive browser refresh on GitHub Pages with HTTP `200`, zero redirect scripts, and identical behavior in local subpath preview (`vite preview --base /plumbing-spa/`).
- **Negative / Trade-offs:** Shareable detail URLs include `#/`. If clean history URLs become a strict requirement later (for example, when moving to Cloudflare Pages / Netlify / Vercel or adding server-side rendering), a future ADR can supersede this decision by switching `HashRouter` to `BrowserRouter` without changing page components or data modules.
- **Follow-ups:** Ensure `02-tech-spec.md` defines the exact route table, unknown-slug fallback behavior, and subpath `vite preview` verification check.

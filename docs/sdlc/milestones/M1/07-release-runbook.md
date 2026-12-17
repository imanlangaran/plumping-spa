# Stage 7 Release Runbook & Rollback Plan — `plumbing-spa` (`M1`)

- **Owner:** Beacon (`release-engineer`)
- **Milestone / Branch:** `M1` / `feature/plumbing-spa-M1` (verified at QA commit `bb54917`, app commit `a7e0b00`)
- **Risk Level:** `low` (`has_db: no`, `has_backend: no`, `has_frontend: yes`, static SPA)
- **Related Docs:**
  - [PRD](../../01-prd.md)
  - [Tech Spec](../../02-tech-spec.md)
  - [ADR 0001 — GitHub Pages Subpath Routing](../../02-adr/0001-github-pages-subpath-routing.md)
  - [Test Plan](../../03-test-plan.md)
  - [Stage 4c Implementation Report](./M1-04c-impl-report.md)
  - [Stage 5a Code Review](./05-code-review.md)
  - [Stage 5c UI & Accessibility Review](./05-ui-review.md)
  - [Stage 6 QA & E2E Report](./06-qa-report.md)

---

## 1. Pre-Deploy Gate & Checklist

All pre-deploy gates for `M1` have been verified on `feature/plumbing-spa-M1` (`a7e0b00` / `bb54917`):

- [x] **CI / Quality Gates Pass:**
  - `npm run typecheck` (`tsc --noEmit`) — `0` errors
  - `npm run lint` (`eslint .`) — `0` errors, `0` warnings
  - `npm test` (`vitest run`) — `9` test files, `20` tests passed (`T-01`–`T-14` + `[M1]` regressions)
  - `npm run build` (`vite build`) — `dist/index.html` (`2.71 kB`), CSS (`28.93 kB` / gzip `5.73 kB`), JS (`238.62 kB` / gzip `73.41 kB`)
- [x] **Reviews & QA Signed Off:**
  - Stage 5a Code Review (`05-code-review.md`): `approved` (`0` Blocker/Critical/Major)
  - Stage 5c UI & Accessibility Review (`05-ui-review.md`): `approved` (`0` Blocker/Critical/Major)
  - Stage 6 QA & E2E Report (`06-qa-report.md`): `qa_verdict: pass` (`T-01`–`T-18` verified)
- [x] **Environment & Config Safe Defaults:**
  - `VITE_BASE_PATH` defaults to `'/plumbing-spa/'` in `vite.config.ts` during `build` (`'/'` during `serve`), and is explicitly set to `'/${{ github.event.repository.name }}/'` in `.github/workflows/deploy.yml`.
  - No `.env` file or runtime secrets are required (`has_db: no`, `has_backend: no`).
- [x] **Database / Schema Migrations:** `N/A` (static frontend-only SPA; no database or backend state).
- [x] **Observability & Monitoring Contract (`02-tech-spec.md` §6):** Verified (`src/utils/telemetry.ts` emits non-PII diagnostics only; zero PII/secrets logged).

### Pre-Flight Local Build & Subpath Verification
Before merging to `main` (or when testing a custom repository name `<repo>`):

```bash
./init.sh
VITE_BASE_PATH="/plumbing-spa/" npm run build
npx vite preview --base /plumbing-spa/ --port 4174
```

Confirm zero root-relative `/assets/` or external CDN URLs in `dist/`:
```bash
grep -rnE '["'\'']/(assets|images|favicon)' dist/index.html   # Expect: no matches
grep -rnE 'https?://(fonts|cdn|unpkg|jsdelivr)' dist/         # Expect: no matches
```

---

## 2. GitHub Pages Subpath Build & Deploy Order

1. **Human Approval & Merge to `main`:**
   - Obtain explicit human approval before merging `feature/plumbing-spa-M1` into `main` and pushing `main` to GitHub.
2. **One-Time GitHub Repository Settings:**
   - Open GitHub repository **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. **Automated Build & Deploy (`.github/workflows/deploy.yml`):**
   - Triggered automatically on `push` to `main` (or manually via **Actions → Deploy Static SPA to GitHub Pages → Run workflow**).
   - `build` job (`ubuntu-latest`, Node `20`):
     1. `actions/checkout@v4`
     2. `actions/setup-node@v4` (`node-version: 20`, `cache: npm`)
     3. `npm ci`
     4. `npm run typecheck && npm run lint && npm test`
     5. `VITE_BASE_PATH="/${{ github.event.repository.name }}/" npm run build`
     6. `actions/upload-pages-artifact@v3` (`path: dist`)
   - `deploy` job (`environment: github-pages`):
     1. `actions/deploy-pages@v4` publishes `dist/` to `https://<username>.github.io/<repo>/`.

---

## 3. Post-Deploy Verification & Smoke Checks

Run these checks immediately after `deploy` completes (replace `<username>` and `<repo>`, e.g. `plumbing-spa`):

- [ ] **HTTP `200` Subpath Root & Assets:**
  ```bash
  curl -fsSI "https://<username>.github.io/<repo>/"
  curl -fsSI "https://<username>.github.io/<repo>/favicon.svg"
  ```
  Verify `HTTP/2 200` and inspect the Network tab in browser DevTools to confirm `assets/index-*.js`, `assets/index-*.css`, and `@fontsource/vazirmatn` `.woff2` files return `200` from `/<repo>/assets/...` with zero `404`s.
- [ ] **Deep-Link & Hard-Reload Smoke Checks (`HashRouter`):**
  - Open `https://<username>.github.io/<repo>/#/services/emergency-leak?area=hawthorne-se` and press hard-reload (`Ctrl+Shift+R`) → renders Service Detail view with Hawthorne SE highlighted (`HTTP 200`).
  - Open `https://<username>.github.io/<repo>/#/areas/pearl-nw` and press hard-reload → renders Pearl District Area Detail view (`HTTP 200`).
  - Open `https://<username>.github.io/<repo>/#/services/bad-slug` → renders Farsi `NotFoundView` with link back to `/` and `tel:` CTA (no blank screen).
- [ ] **Farsi RTL & Bidi Integrity:**
  - Confirm `<html lang="fa" dir="rtl">` in DOM and `og:locale="fa_IR"` in `<head>`.
  - Confirm phone `(503) 555-0148`, email, and ZIP codes render in `dir="ltr"` without scrambled punctuation.
  - Confirm `prefers-reduced-motion: reduce` disables WebGL `<canvas>` ripple and locks `#how-it-works` progress to `100%`.
- [ ] **`LocalBusiness` (`Plumber`) JSON-LD:**
  - Inspect `<script type="application/ld+json">` in page source: `"@type": "Plumber"`, `"inLanguage": "fa"`, valid JSON syntax.

---

## 4. Placeholder Replacement Checklist (Before Client Go-Live)

`M1` ships with clearly marked fictional **Stillwater Plumbing** demo data (`isPlaceholder: true`). Replace all items below in one pass before public business launch:

| File | Fields to Replace | Notes |
|---|---|---|
| `src/config/site.ts` | `businessName`, `cityRegion`, `tagline`, `phoneDisplay`, `phoneHref` (`tel:...`), `email`, `emailHref` (`mailto:...`), `hours`, `licenseLabel`, `addressPlaceholder`, `demoNotice` | Remove or update `isPlaceholder: true` and `demoNotice` once real client details are supplied. |
| `src/data/reviews.ts` | `authorLabel`, `neighborhood`, `serviceSlug`, `rating`, `quote`, `dateLabel` | Replace demo testimonials with verified customer reviews; remove `isPlaceholder: true`. |
| `index.html` | `<title>`, `<meta name="description">`, `og:title`, `og:description`, and `<script type="application/ld+json">` (`name`, `description`, `telephone`, `email`, `openingHours`, `areaServed`, `address`) | Keep `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, and `%BASE_URL%favicon.svg` intact. |
| `src/data/services.ts`, `src/data/areas.ts`, `src/data/stats.ts` *(optional)* | Service descriptions, neighborhood list, response estimates, stats | Update only if client scope or neighborhoods differ from demo data. |

After editing placeholders, update any affected unit assertions in `src/data/__tests__/dataIntegrity.test.ts` (which currently checks `isPlaceholder === true`) and re-run `./init.sh`.

---

## 5. Observability, Alert Thresholds & Deploy-Time Dashboards

Per `02-tech-spec.md` §6 (`has_backend: no`, `has_db: no`):
- **Backend / Server Health (`/api/healthz`, server metrics/logs):** `N/A` (static GitHub Pages CDN hosting only).
- **Client Diagnostics (`src/utils/telemetry.ts`):** Emits non-PII structured JSON events (`{ event, component, webglSupported, reducedMotion }`) in dev/test and on caught `AppErrorBoundary` (`componentDidCatch`) errors. Zero PII, phone inputs, emails, or secrets are logged.
- **Alert Thresholds:**
  - **CI / Deploy Job Failure:** `> 0` failed steps in `build` or `deploy` job → **Critical** (deployment halted automatically; previous Pages deployment remains live).
  - **Asset / Subpath 404 Rate:** `>= 1` HTTP `404` on `/<repo>/` or `/<repo>/assets/*` during post-deploy smoke check → **Critical** (triggers immediate rollback).
  - **Uncaught Client Runtime Errors:** `> 0` `console.error` / `pageerror` events or `AppErrorBoundary` fallback rendered on smoke check → **Critical** (triggers immediate rollback).
  - **JS Bundle Size:** `> 500 kB` gzipped in `vite build` output → **Warning** (investigate unintended heavy dependency before next release).
- **Deploy-Time Dashboard Checks (10-minute post-deploy window):**
  - **GitHub Actions:** Verify `Deploy Static SPA to GitHub Pages` workflow shows green `build` and `deploy` jobs and `deployment.outputs.page_url` matches `https://<username>.github.io/<repo>/`.
  - **Browser DevTools (Network & Console):** Verify `0` failed requests, `0` external CDN font/script calls, and `0` console errors across `/`, `#/services/emergency-leak`, and `#/areas/pearl-nw`.

### Common Failures

| Symptom | Likely Cause | Check Command | Remediation |
|---|---|---|---|
| Blank page + `404` on `/assets/index-*.js` | `VITE_BASE_PATH` mismatch with GitHub repository name | `curl -s "https://<user>.github.io/<repo>/" \| grep -o '/[^"]*assets/[^"]*'` | Verify `deploy.yml` sets `VITE_BASE_PATH: /${{ github.event.repository.name }}/` or pass exact `/<repo>/` subpath. |
| GitHub Pages serves `README.md` or `404` | Pages Source set to branch root instead of GitHub Actions | Check **Settings → Pages → Source** in GitHub repo | Set Source to **GitHub Actions** and re-run `deploy.yml`. |
| Hard refresh on `#/services/...` fails | Missing `HashRouter` or wrong root URL | Verify URL includes `#/` and `src/App.tsx` uses `HashRouter` | Ensure links use `HashRouter` routes (`#/...`). |
| Hero portrait shows static image only | WebGL unavailable or `prefers-reduced-motion: reduce` active | Check DevTools console for `webgl_shader_error` / `webgl_texture_error` | Expected graceful fallback per ADR 0002; no action unless image fails to load. |

---

## 6. Rollback Plan & Criteria

- **Quantitative Rollback Criteria (Mandatory):**
  - Any HTTP `!= 200` (`404` / `5xx`) on `https://<username>.github.io/<repo>/` or its `/assets/*` bundles.
  - Blank `#root` or `AppErrorBoundary` fallback triggered on landing or primary routes.
  - Missing `<html lang="fa" dir="rtl">` or broken JSON-LD in deployed `index.html`.
- **Step 1 — Fastest Lever (Re-run Previous Known-Good Pages Artifact):**
  1. In GitHub **Actions → Deploy Static SPA to GitHub Pages**, open the most recent previous green workflow run.
  2. Click **Re-run all jobs** to re-upload and redeploy the previous `dist` artifact to `github-pages` (~1–2 minutes, no git history rewrite required).
- **Step 2 — Git Code Rollback (if `main` contains a bad commit):**
  1. With explicit human approval, run `git revert <bad-commit-sha>` on `main` and push `main` to trigger a clean `deploy.yml` build.
- **Step 3 — Data / Schema Migration Note:**
  - `N/A` (`has_db: no`, `has_backend: no`). No database or persistent state exists to migrate or roll back.
- **Step 4 — Post-Rollback Verification:**
  - Re-run `curl -fsSI "https://<username>.github.io/<repo>/"` (`HTTP 200`) and smoke-check `#/services/emergency-leak` and `#/areas/pearl-nw` in browser.

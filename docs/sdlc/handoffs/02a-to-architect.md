---
project_slug: plumbing-spa
repo_path: /home/iman/Code/myGithub/plumbing-spa
branch_prefix: feature/plumbing-spa
risk_level: low
has_ui: yes
has_db: no
has_backend: no
has_frontend: yes
milestone: M1
stage: "2a-arch"
review_mode: lite
round: 1
micro_round: 1
auto_dispatch: false
from_role: product-manager
to_role: architect
inputs:
  - docs/sdlc/README.md
  - docs/sdlc/00-intake.md
  - docs/sdlc/01-prd.md
expected_outputs:
  - docs/sdlc/02-tech-spec.md
  - docs/sdlc/02-adr/0001-github-pages-subpath-routing.md
next_handoff_path: docs/sdlc/handoffs/02b-to-ui-designer.md
next_role: ui-designer
---

# Handoff: Stage 1 (`product-manager`) -> Stage 2a (`architect`)

## Context & Approved Decisions
- `plumbing-spa` is a static, frontend-only SPA (`has_db: no`, `has_backend: no`, `has_frontend: yes`, `risk_level: low`, `has_ui: yes`).
- Milestone `M1` covers the full Stillwater Plumbing local service SPA: sticky masthead with mega-menus and "Call now" pill, pine-green (`#163c36`) hero with WebGL water-ripple portrait (plus reduced-motion/non-WebGL fallback), service/area finder, stats row, interactive Services Explorer, "How it works" scroll-progress band, Service Areas SVG river map, reviews, closing band, Service & Area detail views, `tel:`/`mailto:` CTAs, and SEO/JSON-LD metadata.
- Fictional Stillwater Plumbing (Portland, OR) contact details are used as clearly marked placeholders until real client details are provided (subject to human confirmation at Stage 1 Gate).

## Required Work
1. Read `docs/sdlc/README.md`, `docs/sdlc/00-intake.md`, and `docs/sdlc/01-prd.md`.
2. Produce `docs/sdlc/02-tech-spec.md` defining:
   - Frontend stack, build configuration (`base` path for GitHub Pages subpath), and project structure.
   - Component/module architecture, data model for placeholder services/areas/reviews, WebGL water-ripple fallback strategy, and SEO/JSON-LD approach.
   - Verification & test strategy (unit/component tests, 320px/390px responsiveness checks, subpath preview check).
   - Explicit milestone flags (`has_db: no`, `has_backend: no`, `has_frontend: yes`).
3. Produce an ADR (e.g., `docs/sdlc/02-adr/0001-github-pages-subpath-routing.md`) resolving the GitHub Pages subpath routing strategy (hash routing vs. `404.html` + `basename`).
4. Write `docs/sdlc/handoffs/02b-to-ui-designer.md` (`has_ui: yes` -> `ui-designer` is next) and update `docs/sdlc/README.md` before pausing at the Stage 2a human review gate.

## Constraints & Review Notes
- No backend, database, or secrets.
- Every asset reference (images, SVGs, fonts, bundles) must resolve cleanly under a GitHub Pages repository subpath (`/<repo>/`).
- Ensure `prefers-reduced-motion: reduce` and non-WebGL browsers degrade cleanly without errors.

## Acceptance / Exit Criteria
- `docs/sdlc/02-tech-spec.md`, ADR(s), and `docs/sdlc/handoffs/02b-to-ui-designer.md` written using relative links.
- `docs/sdlc/README.md` updated to `current_stage: "2a-arch"`, `status: awaiting_human_review`, `next_role: ui-designer`.

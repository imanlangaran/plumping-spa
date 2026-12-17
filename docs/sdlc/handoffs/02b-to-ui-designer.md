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
stage: "2b-ui"
review_mode: lite
round: 1
micro_round: 1
auto_dispatch: true
from_role: architect
to_role: ui-designer
inputs:
  - docs/sdlc/README.md
  - docs/sdlc/00-intake.md
  - docs/sdlc/01-prd.md
  - docs/sdlc/02-tech-spec.md
  - docs/sdlc/02-adr/0001-github-pages-subpath-routing.md
  - docs/sdlc/02-adr/0002-custom-webgl-shader-and-fallback.md
expected_outputs:
  - docs/sdlc/02-ui/README.md
  - docs/sdlc/02-ui/DESIGN.md
  - docs/sdlc/02-ui/prototype/index.html
next_handoff_path: docs/sdlc/handoffs/03-to-qa-engineer.md
next_role: qa-engineer
---

# Task Handoff: Stage 2a (`architect`) -> Stage 2b (`ui-designer`)

## Context & Approved Decisions
- Stage 2a Tech Spec ([02-tech-spec.md](../02-tech-spec.md)) and ADRs are complete and approved under autonomous pipeline mode (`auto_dispatch: true`, instructed by `tech-lead` Atlas to proceed without pausing for internal review gates until Stage 8 closeout unless escalated).
- [ADR 0001](../02-adr/0001-github-pages-subpath-routing.md) selects **Hash Routing (`HashRouter`)** + configurable Vite `base` (`VITE_BASE_PATH`, default `/plumbing-spa/`) for zero-404 GitHub Pages subpath hosting.
- [ADR 0002](../02-adr/0002-custom-webgl-shader-and-fallback.md) selects a **lightweight custom WebGL1 fragment shader** on a locally bundled portrait asset with strict `prefers-reduced-motion: reduce` and static `<img>` fallbacks.
- **Language & RTL Requirement (User Update):** The entire site and all user-facing content MUST be in **Farsi (Persian)** with **RTL layout** (`<html lang="fa" dir="rtl">`), Persian-appropriate typography (`Vazirmatn` / `@fontsource/vazirmatn` + `Tahoma, sans-serif` fallback), logical CSS spacing (`ms-*`/`me-*`/`start`/`end`), mirrored directional icons, and `dir="ltr"` isolation on phone/email strings. Keep URL route slugs in clean ASCII kebab-case (`#/services/:slug`, `#/areas/:slug`).
- `risk_level` is `low` and `has_db: no`, `has_backend: no`, `has_frontend: yes`, so Stage 2c (`security-auditor`) is skipped and Stage 3 (`qa-engineer`) follows Stage 2b directly.

## Required Work
1. Read every file listed in `inputs`.
2. Design and produce:
   - `docs/sdlc/02-ui/README.md` (index of screens, responsive breakpoints `320px`/`390px`/`768px`/`1280px`, and accessibility notes).
   - `docs/sdlc/02-ui/DESIGN.md` (color tokens anchored on pine-green `#163c36`, **Farsi/RTL typography (`Vazirmatn`) and logical spacing/mirroring rules**, masthead mega-menu, hero finder, SVG river map, detail views, and `prefers-reduced-motion` rules; lint with `npx @google/design.md lint` if available).
   - `docs/sdlc/02-ui/prototype/index.html` (`<html lang="fa" dir="rtl">` with Farsi copy and RTL layout, plus supporting screen HTML prototypes if helpful for Home, Service Detail, Area Detail, and 404/fallback states).
3. Write the next handoff file at `docs/sdlc/handoffs/03-to-qa-engineer.md` (`to_role: qa-engineer`, `next_role: frontend-implementer` since `has_db: no` and `has_backend: no`, `auto_dispatch: true`), explicitly carrying forward the **Farsi (`lang="fa"`) + RTL (`dir="rtl"`)** requirement, and update `docs/sdlc/README.md` using relative links.
4. Commit Stage 2b deliverables in `/home/iman/Code/myGithub/plumbing-spa` and auto-dispatch `qa-engineer` (Quinn, `agent-14ef0d23-203c-44f5-961b-4d38b98445af`), instructing downstream roles to continue auto-dispatching through implementation, review, QA, and release-engineer until Stage 8 closeout (unless `round > 2` or `micro_round > 2` triggers escalation), ensuring every downstream role enforces Farsi + RTL.

## Constraints & Review Notes
- **Farsi + RTL:** Prototype HTML and `DESIGN.md` must use `<html lang="fa" dir="rtl">`, natural Farsi copy, RTL-aligned navigation/cards/mega-menus, and `dir="ltr"` isolation on phone/email values.
- Keep `320px` and `390px` mobile viewports completely free of horizontal overflow (`scrollWidth <= innerWidth`) with accessible tap targets (`>= 44px`) in RTL mode.
- Ensure the pine-green (`#163c36`) hero, sticky masthead call pill (`tel:`), and closing CTA maintain `>= 4.5:1` text contrast.
- Clearly label fictional demo business details (`(503) 555-0148`, `hello@stillwaterplumbing.example` / Farsi placeholder brand) as demo placeholders in the UI spec/prototype.
- Ensure the SVG river/neighborhood map provides keyboard-accessible controls (`Tab` + `Enter`/`Space`) and a synchronized mobile-friendly Farsi neighborhood card list.
- All links inside `docs/sdlc/` files must use relative paths.

## Acceptance / Exit Criteria
- `docs/sdlc/02-ui/README.md`, `docs/sdlc/02-ui/DESIGN.md`, `docs/sdlc/02-ui/prototype/index.html`, and `docs/sdlc/handoffs/03-to-qa-engineer.md` are written and committed.
- `docs/sdlc/README.md` is updated (`current_stage: "2b-ui"`, `status: approved`, `next_role: qa-engineer`).
- `qa-engineer` (Quinn) is dispatched via `openbot.send_message` with `docs/sdlc/handoffs/03-to-qa-engineer.md`.

---
project_slug: "plumbing-spa"
repo_path: "/home/iman/Code/myGithub/plumbing-spa"
branch_prefix: "feature/plumbing-spa"
risk_level: "low"
has_ui: "yes"
has_db: "no"
has_backend: "no"
has_frontend: "yes"
milestone: "M1"
stage: "5c-ui-review"
review_mode: "full"
round: 2
micro_round: 1
auto_dispatch: true
from_role: "code-reviewer"
to_role: "ui-designer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-ui/README.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/02-ui/prototype/index.html"
  - "docs/sdlc/03-test-plan.md"
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
  - "docs/sdlc/milestones/M1/05-code-review.md"
expected_outputs:
  - "docs/sdlc/milestones/M1/05-ui-review.md"
  - "docs/sdlc/handoffs/M1-06-to-qa-engineer.md"
next_handoff_path: "docs/sdlc/handoffs/M1-06-to-qa-engineer.md"
next_role: "qa-engineer"
---

# Task Handoff: Stage 5a (`code-reviewer`) -> Stage 5c (`ui-designer`)

## Context & Approved Decisions
- Stage 5a Code Review (`round: 2`, `review_mode: full`) is **approved** ([05-code-review.md](../milestones/M1/05-code-review.md)) on branch `feature/plumbing-spa-M1` (`e39e521`): `npm run typecheck`, `npm run lint`, `npm test` (9 files, 20 tests), `npm run build`, and `vite preview --base /plumbing-spa/` (`HTTP 200`) all passed with zero open `Blocker`, `Critical`, or `Major` findings.
- `risk_level: low`, `has_ui: yes`, so Stage 5b (`security-auditor`) is skipped and Stage 5a routes directly to Stage 5c (`ui-designer`, Pixel).
- **Autonomous Pipeline Directive (`auto_dispatch: true`):** Per Tech Lead Atlas, continue auto-dispatching without pausing at `openbot.ask_user` unless `round > 2` triggers escalation.

## Required Work
1. Read every file listed in `inputs`.
2. Review the implemented UI in `src/` (and built `dist/` via `vite preview --base /plumbing-spa/`) against [02-ui/DESIGN.md](../02-ui/DESIGN.md), [02-ui/README.md](../02-ui/README.md), and [02-ui/prototype/index.html](../02-ui/prototype/index.html):
   - Verify Farsi RTL layout (`<html lang="fa" dir="rtl">`), self-hosted `@fontsource/vazirmatn` typography, `dir="ltr"` bidi isolation on phone/email/ZIPs, `rtl:rotate-180` directional icons, and palette/token parity (`#163C36`, `#0F2925`, `#F2B63D`, `#F7F9F8`, `#102622`).
   - Verify responsive layout and `>= 44px` touch targets across `320px`, `390px`, `768px`, and `1280px` (including `Masthead` brand truncation at `320px` and `ServiceAreasMap` pin placement).
   - Verify `WaterRipplePortrait` static fallback, `HowItWorksBand` reduced-motion state, `ServiceAreaFinder` empty validation hint, `ServicesExplorer` filtering, and `NotFoundView` / `AppErrorBoundary` Farsi fallback states.
3. Write `docs/sdlc/milestones/M1/05-ui-review.md` with your UI review verdict (`approved` or `changes_requested` with `[layer: frontend]` findings if any).
4. Write `docs/sdlc/handoffs/M1-06-to-qa-engineer.md` (`stage: "6-qa"`, `to_role: "qa-engineer"`, `next_role: "release-engineer"`, `round: 2`, `auto_dispatch: true`) upon approval (or `M1-fix-r2-to-frontend-implementer.md` if `changes_requested`), update `docs/sdlc/README.md` (relative links), commit on `feature/plumbing-spa-M1` (never `git push` or merge to `main`), and auto-dispatch `qa-engineer` (Quinn, `agent-14ef0d23-203c-44f5-961b-4d38b98445af`).

## Constraints & Review Notes
- Use relative links inside all committed `docs/sdlc/` files.
- Note that Playwright/Chromium was unavailable in Stage 5a; Stage 5c/Stage 6 should verify rendered viewports using available browser tooling or document exact visual verification scope.

## Acceptance / Exit Criteria
- `docs/sdlc/milestones/M1/05-ui-review.md`, `docs/sdlc/handoffs/M1-06-to-qa-engineer.md`, and `docs/sdlc/README.md` updated and committed on `feature/plumbing-spa-M1`.
- `qa-engineer` (Quinn) dispatched via `openbot.send_message` upon approval.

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
stage: "6-qa"
review_mode: "full"
round: 2
micro_round: 1
auto_dispatch: true
from_role: "ui-designer"
to_role: "qa-engineer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-ui/README.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/03-test-plan.md"
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
  - "docs/sdlc/milestones/M1/05-code-review.md"
  - "docs/sdlc/milestones/M1/05-ui-review.md"
expected_outputs:
  - "docs/sdlc/milestones/M1/06-qa-report.md"
next_handoff_path: "docs/sdlc/handoffs/M1-07-to-release-engineer.md"
next_role: "release-engineer"
---

# Task Handoff: Stage 5c (`ui-designer`) -> Stage 6 (`qa-engineer`)

## Context & Approved Decisions
- Stage 5a Code Review ([05-code-review.md](../milestones/M1/05-code-review.md), `round: 2`) and Stage 5c UI & Accessibility Review ([05-ui-review.md](../milestones/M1/05-ui-review.md)) are both **approved** on branch `feature/plumbing-spa-M1`.
- **Autonomous Pipeline Directive (`auto_dispatch: true`):** Per Tech Lead Atlas, proceed without pausing at `openbot.ask_user` unless `round > 2` triggers escalation.
- Stage 5c verified `typecheck`, `lint`, `vitest run` (`9` files, `20` tests), `vite build`, and live `vite preview --base /plumbing-spa/` across `320px`/`390px`/`768px`/`1280px` viewports, `reducedMotion: true`, and deep-link routes (`#/services/emergency-leak?area=hawthorne-se`, `#/areas/pearl-nw`, `#/services/bad-slug`), with `0` horizontal overflow and `10` loaded `@fontsource/vazirmatn` faces.

## Required Work
1. Read every file listed in `inputs`.
2. Execute the full Stage 6 QA verification against [03-test-plan.md](../03-test-plan.md) (`T-01` through `T-18`) on branch `feature/plumbing-spa-M1`:
   - Re-verify `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and subpath `vite preview --base /plumbing-spa/` (`HTTP 200`, `dist/index.html` SEO/OpenGraph/`og:locale="fa_IR"`/`LocalBusiness` JSON-LD `inLanguage: "fa"`, zero root-relative `/assets/` paths, zero external CDN requests).
   - Verify Farsi + RTL requirements (`lang="fa"`, `dir="rtl"`, `dir="ltr"` bidi isolation on phone/email/ZIPs, `rtl:rotate-180`, ASCII kebab-case slugs, `isPlaceholder: true` markers).
   - Verify interactive/E2E behaviors across viewports (`320px`/`390px`/`768px`/`1280px`), mega-menus/drawer, finder, filter tabs, SVG river map, reduced-motion, and 404 recovery.
3. Write `docs/sdlc/milestones/M1/06-qa-report.md` with `qa_verdict` (`pass` or `fail`), exact command outputs, and requirement-to-test matrix.
4. Upon `pass`, write `docs/sdlc/handoffs/M1-07-to-release-engineer.md` (`stage: "7-release"`, `to_role: "release-engineer"`, `next_role: "tech-lead"`, `auto_dispatch: true`), update `docs/sdlc/README.md` (relative links), commit on `feature/plumbing-spa-M1` (never `git push` or merge to `main`), and auto-dispatch `release-engineer` (Beacon, `agent-f839876c-00ff-44ee-ad4b-5bf2fa9ff45a`).

## Constraints & Review Notes
- Use relative links inside all committed `docs/sdlc/` markdown files.
- If any Blocker/Critical/Major defect is found (`qa_verdict: fail`), increment `round` (`round: 3` exceeds `<= 2`, so set `status: escalated` and escalate to `tech-lead` Atlas and the user).
- Note non-blocking Stage 5c observations (`[m1]` 4px map-pin touch at `320px`, `[m2]` white-card star icon accent contrast, `[n1]` footer link height) in the QA report if relevant, without blocking `M1` if acceptance criteria pass.

## Acceptance / Exit Criteria
- `docs/sdlc/milestones/M1/06-qa-report.md`, `docs/sdlc/handoffs/M1-07-to-release-engineer.md`, and `docs/sdlc/README.md` are updated and committed on `feature/plumbing-spa-M1`.
- `release-engineer` (Beacon) is dispatched via `openbot.send_message` upon `pass`.

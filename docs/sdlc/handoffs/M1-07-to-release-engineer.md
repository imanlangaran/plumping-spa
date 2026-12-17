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
stage: "7-release"
review_mode: "full"
round: 2
micro_round: 1
auto_dispatch: true
from_role: "qa-engineer"
to_role: "release-engineer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-adr/0001-github-pages-subpath-routing.md"
  - "docs/sdlc/03-test-plan.md"
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
  - "docs/sdlc/milestones/M1/05-code-review.md"
  - "docs/sdlc/milestones/M1/05-ui-review.md"
  - "docs/sdlc/milestones/M1/06-qa-report.md"
expected_outputs:
  - "docs/sdlc/milestones/M1/07-release-runbook.md"
next_handoff_path: "docs/sdlc/handoffs/M1-08-to-tech-lead.md"
next_role: "tech-lead"
---

# Task Handoff: Stage 6 (`qa-engineer`) -> Stage 7 (`release-engineer`)

## Context & Approved Decisions
- Stage 6 QA & E2E verification ([06-qa-report.md](../milestones/M1/06-qa-report.md)) **passed** (`qa_verdict: pass`, `T-01`–`T-18` verified on `feature/plumbing-spa-M1`), following approved Stage 5a Code Review (`round: 2`) and Stage 5c UI Review.
- **Autonomous Pipeline Directive (`auto_dispatch: true`):** Per Tech Lead Atlas, proceed without pausing at `openbot.ask_user`, commit on `feature/plumbing-spa-M1` (never `git push` or merge to `main`), and auto-dispatch `tech-lead` (Atlas, `agent-1550ddb1-dfd4-43b5-afc2-5ebb44ad17c0`) for Stage 8 closeout.

## Required Work
1. Read every file listed in `inputs`, plus `init.sh`, `package.json`, `vite.config.ts`, and `.github/workflows/deploy.yml`.
2. Write `docs/sdlc/milestones/M1/07-release-runbook.md` covering:
   - Exact GitHub Pages subpath build & deploy steps (`VITE_BASE_PATH="/<repo>/" npm run build`, GitHub Actions `deploy.yml` workflow, and GitHub Pages Settings -> Source: GitHub Actions).
   - Pre-flight & post-deploy verification checklist (HTTP `200` on `/<repo>/`, deep-link `#/services/:slug` & `#/areas/:slug` smoke checks, Farsi RTL `<html lang="fa" dir="rtl">`, `LocalBusiness` JSON-LD, and placeholder replacement checklist for `src/config/site.ts`, `src/data/reviews.ts`, and `index.html`).
   - Rollback procedure (`git revert` / re-run previous Pages workflow artifact).
3. Write `docs/sdlc/handoffs/M1-08-to-tech-lead.md` (`stage: "8-closeout"`, `to_role: "tech-lead"`, `next_role: "none"`, `auto_dispatch: true`), update `docs/sdlc/README.md` (`current_stage: "7-release"`, `status: approved`, `next_role: "tech-lead"`, relative links), commit on `feature/plumbing-spa-M1` (never `git push` or merge to `main`), and auto-dispatch `tech-lead` (Atlas, `agent-1550ddb1-dfd4-43b5-afc2-5ebb44ad17c0`).

## Constraints & Review Notes
- Use relative paths for all links inside committed `docs/sdlc/` files.
- Never run `git push` or merge `feature/plumbing-spa-M1` into `main` without explicit user approval.

## Acceptance / Exit Criteria
- `docs/sdlc/milestones/M1/07-release-runbook.md`, `docs/sdlc/handoffs/M1-08-to-tech-lead.md`, and `docs/sdlc/README.md` are updated and committed on `feature/plumbing-spa-M1`.
- `tech-lead` (Atlas) is dispatched via `openbot.send_message`.

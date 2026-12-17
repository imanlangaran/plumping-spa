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
stage: "1-prd"
review_mode: lite
round: 1
micro_round: 1
auto_dispatch: false
from_role: tech-lead
to_role: product-manager
inputs:
  - docs/sdlc/README.md
  - docs/sdlc/00-intake.md
expected_outputs:
  - docs/sdlc/01-prd.md
next_handoff_path: docs/sdlc/handoffs/02a-to-architect.md
next_role: architect
---

# Handoff: Stage 0 (`tech-lead`) -> Stage 1 (`product-manager`)

## Context & Approved Decisions
- `plumbing-spa` is a static, frontend-only SPA (`has_db: no`, `has_backend: no`, `has_frontend: yes`, `risk_level: low`, `has_ui: yes`).
- Target deployment is GitHub Pages under a repository subpath.
- Primary goal: introduce the local plumbing service with a prominent tap-to-call phone CTA and full mobile responsiveness (320px/390px+).

## Required Work
- Produce `docs/sdlc/01-prd.md` covering user stories, acceptance criteria, and scope for M1 based on `docs/sdlc/00-intake.md` and the Stillwater Plumbing brief.
- If any product/technical questions arise, send them to `tech-lead` (bounded <= 2 rounds).
- Write `docs/sdlc/handoffs/02a-to-architect.md` and pause at the Stage 1 human review gate.

## Constraints & Review Notes
- No backend or database.
- Keep fictional demo contact details clearly marked as placeholders until real client details are provided.

## Acceptance / Exit Criteria
- `docs/sdlc/01-prd.md` and `docs/sdlc/handoffs/02a-to-architect.md` written with relative links.
- `docs/sdlc/README.md` updated to `current_stage: "1-prd"`, `status: awaiting_human_review`.

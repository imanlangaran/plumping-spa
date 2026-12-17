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
stage: "5a-code-review"
review_mode: "full"
round: 1
micro_round: 1
auto_dispatch: true
from_role: "frontend-implementer"
to_role: "code-reviewer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-adr/0001-github-pages-subpath-routing.md"
  - "docs/sdlc/02-adr/0002-custom-webgl-shader-and-fallback.md"
  - "docs/sdlc/02-ui/README.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/03-test-plan.md"
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
expected_outputs:
  - "docs/sdlc/milestones/M1/M1-05a-code-review.md"
  - "docs/sdlc/handoffs/M1-05c-to-ui-designer.md"
next_handoff_path: "docs/sdlc/handoffs/M1-05c-to-ui-designer.md"
next_role: "ui-designer"
---

# Task Handoff: Stage 4c (`frontend-implementer`) -> Stage 5a (`code-reviewer`)

## Summary
Milestone `M1` frontend implementation is complete on branch `feature/plumbing-spa-M1` and verified with `npm run typecheck`, `npm run lint`, `npm test` (9 files, 18 tests passing covering `T-01`–`T-14`), and `npm run build` (`VITE_BASE_PATH` default `/plumbing-spa/`).

## Review Focus
- Verify Farsi RTL implementation (`<html lang="fa" dir="rtl">`, logical Tailwind utilities, `dir="ltr"` bidi isolation on phone/email/ZIPs, `rtl:rotate-180` on directional icons, self-hosted `@fontsource/vazirmatn`).
- Verify ADR-0001 (`HashRouter` + subpath `base` + zero root-relative `/assets/...` paths) and ADR-0002 (`WaterRipplePortrait` WebGL1 + `prefers-reduced-motion` + `webglcontextlost` + static `<img>` fallback).
- Verify `isPlaceholder: true` markers and non-PII telemetry in `AppErrorBoundary` and `WaterRipplePortrait`.
- Per Tech Lead Atlas's autonomous pipeline directive (`auto_dispatch: true`, `round: 1`), auto-dispatch `ui-designer` (Stage 5c) after passing Stage 5a unless `round > 2` triggers escalation.

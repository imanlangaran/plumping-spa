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
stage: "4c-frontend-fix"
review_mode: "full"
round: 2
micro_round: 1
auto_dispatch: true
from_role: "code-reviewer"
to_role: "frontend-implementer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-adr/0002-custom-webgl-shader-and-fallback.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/milestones/M1/05-code-review.md"
expected_outputs:
  - "src/components/home/WaterRipplePortrait.tsx"
  - "src/components/home/__tests__/WaterRipplePortrait.test.tsx"
  - "src/components/layout/Masthead.tsx"
  - "docs/sdlc/milestones/M1/M1-04c-impl-report.md"
  - "docs/sdlc/handoffs/M1-05a-to-code-reviewer.md"
next_handoff_path: "docs/sdlc/handoffs/M1-05a-to-code-reviewer.md"
next_role: "code-reviewer"
---

# Task Handoff: Stage 5a Fix Round 1 (`code-reviewer`) -> Stage 4c Fix (`frontend-implementer`)

## Context & Approved Decisions
- Stage 5a holistic review ([05-code-review.md](../milestones/M1/05-code-review.md)) verified `typecheck`, `lint`, `npm test` (9 files, 18 tests), `npm run build`, subpath preview (`HTTP 200`), RTL logical utilities, bidi isolation, and placeholder hygiene, and returned `changes_requested` (`round: 1`) with **2 `Major` findings** (`[layer: frontend]`).
- `affected_layers`: `["frontend"]` (`has_db: no`, `has_backend: no`).
- Per Tech Lead Atlas's autonomous pipeline directive (`auto_dispatch: true`, `round: 2 <= 2`), apply fixes, update `M1-04c-impl-report.md` and `M1-05a-to-code-reviewer.md` (`round: 2`, `review_mode: full`), commit, and auto-dispatch `code-reviewer` (Vigil) without pausing at `openbot.ask_user`.

## Required Work
1. Read [05-code-review.md](../milestones/M1/05-code-review.md) and fix all `Major` findings:
   - **`[M1]` (`src/components/home/WaterRipplePortrait.tsx`):**
     - Pass normalized ripple age `Math.min(1, Math.max(0, (now - r.startTime) / RIPPLE_DURATION_MS))` (`[0, 1]`) in `u_ripples` from JS and remove `u_time` from the GLSL ES 1.00 `mediump float` shader so mobile `fp16` GPUs never overflow after `65.5s`.
     - Track texture upload state (`texUploadedRef`): never call `glCtx.drawArrays` before `texImage2D` succeeds, emit telemetry and fall back via `setWebglAvailable(false)` if `texImage2D` fails, and decouple texture upload from shader compilation so `img.onLoad` does not recompile/relink the WebGL program twice.
     - Add unit assertions in `src/components/home/__tests__/WaterRipplePortrait.test.tsx` covering normalized `[0, 1)` age packing under large `performance.now()` timestamps (`> 100000`) and clean fallback on `texImage2D` error.
   - **`[M2]` (`src/components/layout/Masthead.tsx`):**
     - Replace `shrink-0` with `min-w-0` on the brand `<Link>` (`Masthead.tsx:92`) so `<span className="truncate">` works at `320px` mobile width without pushing or clipping the `"تماس فوری"` pill and `44x44px` menu toggle.
2. Address `Minor`/`Nit` items `[m1]`–`[m4]` and `[n1]` if straightforward (`prefers-reduced-motion` check + timer cleanup on `handleHowItWorksClick`, directional arrow consistency on `"بازگشت به صفحه اصلی"`, `webgl_shader_error` telemetry, `max-w-[1200px]` on detail pages).
3. Re-run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` after the final edit, update `docs/sdlc/milestones/M1/M1-04c-impl-report.md`, refresh `docs/sdlc/handoffs/M1-05a-to-code-reviewer.md` (`round: 2`, `review_mode: full`, `auto_dispatch: true`), update `docs/sdlc/README.md`, commit, and dispatch `code-reviewer` (Vigil).

## Constraints & Review Notes
- Keep `affected_layers: ["frontend"]`; do not modify `02-tech-spec.md`, `02-adr/*`, or `02-ui/DESIGN.md`.
- Maintain strict RTL logical utilities (`ms-*`/`me-*`/`ps-*`/`pe-*`/`start-*`/`end-*`/`text-start`), `dir="ltr"` bidi isolation, `isPlaceholder: true` markers, and relative links in `docs/sdlc/`.

## Acceptance / Exit Criteria
- `[M1]` and `[M2]` resolved with `WaterRipplePortrait.test.tsx` regression coverage added.
- `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` all pass with zero errors/warnings after the final edit.
- Deliverables committed on `feature/plumbing-spa-M1` and `code-reviewer` (Vigil) re-dispatched for Stage 5a (`round: 2`).

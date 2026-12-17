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
stage: "3-test-plan"
review_mode: "lite"
round: 1
micro_round: 1
auto_dispatch: true
from_role: "ui-designer"
to_role: "qa-engineer"
inputs:
  - "docs/sdlc/README.md"
  - "docs/sdlc/00-intake.md"
  - "docs/sdlc/01-prd.md"
  - "docs/sdlc/02-tech-spec.md"
  - "docs/sdlc/02-adr/0001-github-pages-subpath-routing.md"
  - "docs/sdlc/02-adr/0002-custom-webgl-shader-and-fallback.md"
  - "docs/sdlc/02-ui/README.md"
  - "docs/sdlc/02-ui/DESIGN.md"
  - "docs/sdlc/02-ui/prototype/index.html"
expected_outputs:
  - "docs/sdlc/03-test-plan.md"
next_handoff_path: "docs/sdlc/handoffs/M1-04c-to-frontend-implementer.md"
next_role: "frontend-implementer"
---

# Task Handoff: Stage 2b (`ui-designer`) -> Stage 3 (`qa-engineer`)

## Context & Approved Decisions
- Stage 2b UI Spec ([02-ui/README.md](../02-ui/README.md)), normative token spec ([02-ui/DESIGN.md](../02-ui/DESIGN.md), validated with `npx @google/design.md lint` — 0 errors, 0 warnings), and Farsi RTL clickable HTML prototypes ([02-ui/prototype/index.html](../02-ui/prototype/index.html), `service-detail.html`, `area-detail.html`, `not-found.html`) are complete and committed.
- **Autonomous Pipeline Directive (`auto_dispatch: true`):** Per Tech Lead Atlas, continue auto-dispatching without pausing for human review gates until Stage 8 closeout (unless `round > 2` or `micro_round > 2` triggers escalation).
- **Mandatory Farsi + RTL Requirement:** All visible UI copy, navigation labels, service/area titles & descriptions, stats, process steps, reviews, error/not-found messages, ARIA labels, and SEO/JSON-LD metadata (`lang="fa"`, `dir="rtl"`, `og:locale="fa_IR"`, `inLanguage: "fa"`) MUST be in Farsi (Persian), using self-hosted `@fontsource/vazirmatn` (`'Vazirmatn', Tahoma, sans-serif`), Tailwind logical utilities (`ms-*`/`me-*`/`start`/`end`/`text-start`), `rtl:rotate-180` on directional icons, and `dir="ltr"` isolation on phone numbers, emails, and postal codes. URL slugs remain clean ASCII kebab-case (`#/services/:slug`, `#/areas/:slug`).
- `risk_level: low`, `has_db: no`, `has_backend: no`, `has_frontend: yes`, so Stage 2c (`security-auditor`), Stage 4a (`db-implementer`), and Stage 4b (`backend-implementer`) are skipped; Stage 3 hands off directly to Stage 4c (`frontend-implementer`, Prism).

## Required Work
1. Read every file listed in `inputs`.
2. Author `docs/sdlc/03-test-plan.md` covering M1 (`US-1.1` through `US-4.2`) and all Stage 2a/2b technical & UX contracts:
   - **Unit & Component Tests (`vitest` + `@testing-library/react`):**
     - `dataIntegrity.test.ts`: unique ASCII kebab-case slugs, valid cross-references, Farsi copy presence, `isPlaceholder: true` markers on fictional `(503) 555-0148` / `hello@stillwaterplumbing.example` config & reviews.
     - `Masthead.test.tsx`: sticky `"تماس فوری"` `tel:` pill on desktop/mobile, mega-menu open/close, `Escape` returning focus to trigger, click-outside dismissal, navigation to `#/services/:slug` and `#/areas/:slug`, mobile drawer toggle.
     - `WaterRipplePortrait.test.tsx`: baseline `<img>` always rendered, WebGL1 null-context fallback, `webglcontextlost` cleanup, and `prefers-reduced-motion: reduce` tearing down `<canvas>` without runtime errors.
     - `ServiceAreaFinder.test.tsx`: service+area query routing, area-only routing, empty submission `role="status"` hint + focus return.
     - `ServicesExplorer.test.tsx`, `ServiceAreasMap.test.tsx`, `HowItWorksBand.test.tsx`: category filter switching, keyboard `Tab` + `Enter`/`Space` and `aria-label` checks on SVG river map pins & list, static 100% progress state under `prefers-reduced-motion: reduce`.
     - `DetailRoutes.test.tsx`: valid service/area detail rendering, `?area=` highlight, and unknown slug / `*` `NotFoundView` recovery.
   - **RTL, Accessibility & Subpath Verification:**
     - Verify `<html lang="fa" dir="rtl">`, `og:locale="fa_IR"`, `LocalBusiness` (`Plumber`) JSON-LD (`inLanguage: "fa"`), `dir="ltr"` isolation on phone/email/ZIP spans, and zero external CDN font/script calls.
     - Verify `npm run build` + `vite preview --base /plumbing-spa/` emits zero root-relative `/assets/...` paths and returns HTTP `200`.
     - Verify `0px` horizontal overflow (`scrollWidth <= innerWidth`) and `>= 44px` tap target sizing across `320px`, `390px`, `768px`, and `1280px` in RTL mode.
3. Write the next handoff file at `docs/sdlc/handoffs/M1-04c-to-frontend-implementer.md` (`stage: "4c-frontend"`, `to_role: frontend-implementer`, `next_role: code-reviewer`, `review_mode: full`, `auto_dispatch: true`), explicitly carrying forward the Farsi + RTL requirements and `02-ui/DESIGN.md` token export (`npx @google/design.md export --format json-tailwind`).
4. Update `docs/sdlc/README.md` (`current_stage: "3-test-plan"`, `status: approved`, `next_role: frontend-implementer`, relative links).
5. Commit Stage 3 deliverables in `/home/iman/Code/myGithub/plumbing-spa` (never `git push` or merge to `main`) and auto-dispatch `frontend-implementer` (Prism, `agent-f5bad57e-4cbf-4f6c-99fc-b85fdb682303`), instructing downstream roles to continue auto-dispatching through `code-reviewer` (Stage 5a), `ui-designer` (Stage 5c), `qa-engineer` (Stage 6), `release-engineer` (Stage 7), and `tech-lead` (Stage 8) unless escalation occurs.

## Constraints & Review Notes
- Ensure all links inside `docs/sdlc/` markdown files use relative paths.
- Preserve clear `isPlaceholder: true` markers for fictional demo contact/review data.
- Ensure test cases explicitly guard against physical CSS directional classes (`ml-`, `mr-`, `left-`, `right-`) where logical RTL utilities are required.

## Acceptance / Exit Criteria
- `docs/sdlc/03-test-plan.md` and `docs/sdlc/handoffs/M1-04c-to-frontend-implementer.md` are written and committed.
- `docs/sdlc/README.md` is updated (`current_stage: "3-test-plan"`, `status: approved`, `next_role: frontend-implementer`).
- `frontend-implementer` (Prism) is dispatched via `openbot.send_message` with `docs/sdlc/handoffs/M1-04c-to-frontend-implementer.md`.

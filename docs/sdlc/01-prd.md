# PRD: Stillwater Plumbing Local Service SPA (`plumbing-spa`)

- **Status:** In Review
- **Owner:** Maya (Product Manager)
- **Date:** 2026-12-17
- **Milestone:** M1
- **Intake Reference:** [00-intake.md](./00-intake.md)

## 1. Problem & Context
A local plumbing service needs an online presence to introduce its business, explain its services and coverage areas, and convert visitors into phone or email inquiries. Today, no web application exists in the repository. Visitors—especially homeowners on mobile phones dealing with urgent plumbing issues—need an immediate, friction-free way to understand what services are offered, confirm their neighborhood is covered, and tap to call or email without navigating complex forms or waiting on a backend.

## 2. Goals & Success Criteria
- **Goal 1 — Immediate Contact Conversion:** Present a prominent tap-to-call (`tel:`) phone CTA and `mailto:` email option above the fold and in the sticky header so visitors can initiate contact in one tap/click.
- **Goal 2 — Clear Service & Area Discovery:** Allow visitors to browse plumbing services, explore covered neighborhoods, and inspect dedicated detail views for individual services and areas.
- **Goal 3 — Mobile-First & Accessible Experience:** Deliver a responsive layout that works cleanly down to 320px and 390px viewports and respects `prefers-reduced-motion` preferences.
- **Goal 4 — Zero-Backend Subpath Hosting:** Build and package the site as a static single-page application (SPA) deployable to GitHub Pages under a repository subpath (`https://<username>.github.io/<repo>/`).

## 3. Non-Goals (Out of Scope)
- Backend APIs, databases, or server-side persistence (`has_db: no`, `has_backend: no`).
- User authentication, customer accounts, or admin portals.
- Online appointment booking calendars, payment processing, or invoicing.
- Live chat widgets, CRM integrations, or form-submission servers.
- Finalized real-world client branding, phone numbers, or legal copy (demo placeholders are used until supplied).

## 4. Users & Epics
- **Actors:**
  - **Local Visitor (Homeowner / Property Manager):** Browsing on mobile or desktop to verify service availability and call/email for plumbing help.
  - **Site Owner / Reviewer:** Reviewing the demo SPA on GitHub Pages before supplying real business details.
- **Epics:**
  - `E1`: Masthead Navigation, Hero & Direct Contact CTAs
  - `E2`: Interactive Services Explorer, Service Areas Map & Detail Views
  - `E3`: Trust Signals, Process Walkthrough & Closing Band
  - `E4`: Mobile Responsiveness, Accessibility & GitHub Pages Subpath Delivery

## 5. User Stories & Acceptance Criteria (M1)

### Story `US-1.1`: Sticky Masthead, Mega-Menus & Primary Call CTA
**Epic:** `E1`
**As a** local visitor,
**I want** a sticky navigation bar with Services and Service Areas menus and a prominent "Call now" button,
**So that** I can jump to any service or area or call immediately from anywhere on the page.

#### Acceptance Criteria
- [ ] **Given** a visitor loads the page on desktop or mobile, **when** they scroll down the page, **then** the masthead remains sticky at the top with a visible "Call now" pill linking to a valid `tel:` URI.
- [ ] **Given** a visitor opens the Services or Service Areas mega-menu, **when** they select a specific service or area item, **then** the app navigates to that service or area detail view and closes the menu.
- [ ] **Edge case (Mobile menu):** **Given** a viewport width of 320px or 390px, **when** the visitor opens the mobile navigation drawer/menu, **then** all links and the "Call now" CTA remain accessible without horizontal overflow or clipped text.

#### Definition of Done (DoD)
- [ ] All Acceptance Criteria verified with component/E2E or manual viewport checks
- [ ] Automated tests cover menu open/close and navigation links
- [ ] Build and linter clean; code review has no open Blocker/Critical/Major findings

---

### Story `US-1.2`: Pine-Green Hero, Service/Area Finder & Contact CTAs
**Epic:** `E1`
**As a** homeowner with a plumbing need,
**I want** a clear hero section with a quick service/area finder and direct call/email actions,
**So that** I can immediately confirm my need is covered and reach the plumber.

#### Acceptance Criteria
- [ ] **Given** the visitor lands on the home view, **when** the hero renders, **then** it displays the pine-green (`#163c36`) hero surface, headline, portrait visual, service/area finder, and both `tel:` call and `mailto:` email CTAs.
- [ ] **Given** the visitor uses the hero service/area finder, **when** they select a service and/or area and submit, **then** they are routed to the matching service or area detail view.
- [ ] **Edge case (WebGL unavailable or reduced motion):** **Given** a browser without WebGL support or with `prefers-reduced-motion: reduce`, **when** the hero renders, **then** the water-ripple effect degrades gracefully to a static portrait without runtime errors or animation.

#### Definition of Done (DoD)
- [ ] All Acceptance Criteria verified with tests and visual check
- [ ] Reduced-motion and WebGL-fallback paths tested
- [ ] Build and linter clean

---

### Story `US-2.1`: Interactive Services Explorer & Service Detail View
**Epic:** `E2`
**As a** local visitor,
**I want** to browse plumbing services interactively and open a dedicated detail view for each service,
**So that** I can understand what is included before calling.

#### Acceptance Criteria
- [ ] **Given** the visitor is on the home view, **when** they interact with the Services Explorer, **then** they can switch between or filter available plumbing services and see each service's summary.
- [ ] **Given** the visitor selects a service, **when** the Service Detail view loads, **then** it displays the service title, scope details, and a direct `tel:` / `mailto:` CTA plus a way to return to the home view.
- [ ] **Error case (Unknown service route):** **Given** a visitor navigates to an unrecognized service slug, **when** the route resolves, **then** a clear fallback/not-found state is shown with a link back to the home view (no blank screen or uncaught error).

#### Definition of Done (DoD)
- [ ] All Acceptance Criteria verified with automated tests
- [ ] Unknown route fallback verified
- [ ] Build and linter clean

---

### Story `US-2.2`: Service Areas SVG River Map & Area Detail View
**Epic:** `E2`
**As a** local homeowner,
**I want** to view covered neighborhoods on an illustrated river map and open area-specific details,
**So that** I can verify Stillwater Plumbing serves my neighborhood.

#### Acceptance Criteria
- [ ] **Given** the visitor views the Service Areas section, **when** it renders, **then** an SVG river map and selectable area list are displayed clearly on both desktop and mobile viewports.
- [ ] **Given** the visitor selects an area on the map or list, **when** they activate it (click or keyboard Enter/Space), **then** the Area Detail view opens with neighborhood coverage info and a direct call/email CTA.
- [ ] **Edge case (Keyboard & screen reader):** **Given** a keyboard-only user, **when** they tab through the area controls, **then** each interactive area has a visible focus indicator and descriptive accessible label.

#### Definition of Done (DoD)
- [ ] All Acceptance Criteria verified with automated tests
- [ ] Keyboard navigation and accessible labels verified
- [ ] Build and linter clean

---

### Story `US-3.1`: Stats Row, "How It Works" Progress Band, Reviews & Closing Band
**Epic:** `E3`
**As a** prospective customer,
**I want** to see service stats, a clear step-by-step process, customer reviews, and a final call-to-action band,
**So that** I feel confident calling Stillwater Plumbing.

#### Acceptance Criteria
- [ ] **Given** the visitor scrolls through the home page, **when** each band enters the viewport, **then** the stats row, "How it works" scroll-progress band, customer reviews, and closing CTA band render with readable contrast and aligned layout.
- [ ] **Given** `prefers-reduced-motion: reduce` is enabled, **when** the visitor scrolls through the "How it works" band, **then** all process steps remain readable without forced scroll-jacking or jarring motion.
- [ ] **Placeholder clarity:** **Given** demo business data is used (Stillwater Plumbing, Portland, OR), **when** contact details and reviews are displayed, **then** fictional demo contact details are clearly marked as placeholders in code/config for easy client replacement.

#### Definition of Done (DoD)
- [ ] All Acceptance Criteria verified with tests and visual review
- [ ] Reduced-motion behavior verified
- [ ] Build and linter clean

---

### Story `US-4.1`: Mobile Responsiveness (320px/390px+) & Accessibility
**Epic:** `E4`
**As a** mobile visitor,
**I want** the entire SPA to fit cleanly on small screens without horizontal scrolling or tiny tap targets,
**So that** I can read services and tap to call comfortably with one hand.

#### Acceptance Criteria
- [ ] **Given** the app is viewed at `320px` and `390px` viewport widths, **when** navigating the home view, service detail view, and area detail view, **then** horizontal overflow is `0px` (`scrollWidth <= innerWidth`).
- [ ] **Given** interactive buttons and links (`Call now`, menu triggers, service/area cards), **when** rendered on mobile, **then** primary tap targets meet accessible sizing and spacing without overlapping elements.

#### Definition of Done (DoD)
- [ ] Verified at 320px, 390px, 768px, and 1280px viewports
- [ ] Build and linter clean

---

### Story `US-4.2`: GitHub Pages Subpath Deployment & SEO/JSON-LD Metadata
**Epic:** `E4`
**As a** site owner,
**I want** the built SPA to run cleanly under a GitHub Pages repository subpath with local-business SEO metadata,
**So that** all routes, assets, and search snippets work on `https://<username>.github.io/<repo>/`.

#### Acceptance Criteria
- [ ] **Given** the production bundle is built and served from a non-root subpath (e.g., `/plumbing-spa/`), **when** loading the home page and navigating to service/area detail views, **then** all JS, CSS, SVG, and image assets load with HTTP 200 (no broken root-relative `/assets/...` paths).
- [ ] **Given** a visitor opens or refreshes a deep link (e.g., a service or area detail URL) under the subpath, **when** the browser requests that URL on GitHub Pages, **then** the app renders the intended view rather than a dead 404 page.
- [ ] **Given** the HTML document head is inspected, **when** built, **then** semantic title, meta description, Open Graph tags, and LocalBusiness JSON-LD structured data are present.

#### Definition of Done (DoD)
- [ ] Production build verified under a subpath preview
- [ ] JSON-LD and meta tags verified in built HTML
- [ ] Build, linter, and automated tests pass

## 6. Constraints & Non-Functional Requirements
- **Security & Privacy:** Static client-side SPA only; zero secrets, zero API keys, zero user data collection. Fictional demo contact details must be clearly marked as placeholders.
- **Compatibility & Hosting:** Must deploy cleanly to GitHub Pages under a repository subpath (`/<repo>/`), supporting direct URLs and page refreshes without a custom server.
- **Responsiveness & Accessibility:** Zero horizontal overflow at 320px and 390px+; semantic HTML landmarks; keyboard navigable; honors `prefers-reduced-motion: reduce`; graceful fallback when WebGL is unavailable.

## 7. Open Questions & Pending Decisions
- [ ] `[PENDING HUMAN DECISION]` **Business Identity & Contact Details:** Confirm using the fictional **Stillwater Plumbing** (Portland, OR) demo identity, phone number, email, and neighborhood coverage areas as clearly marked placeholders until real client details are provided.
- [ ] `[TECHNICAL — FOR ARCHITECT]` **GitHub Pages Subpath Routing Strategy:** Decide between hash routing vs. SPA fallback routing (`404.html` + `basename`) in Stage 2a (`02-tech-spec.md`).

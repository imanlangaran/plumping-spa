# Stage 0: Intake — `plumbing-spa`

## Project Overview
- **Project Slug:** `plumbing-spa`
- **Repository Path:** `/home/iman/Code/myGithub/plumbing-spa`
- **Branch Prefix:** `feature/plumbing-spa`
- **Scope Tier:** `medium`
- **Risk Level:** `low` (static frontend-only SPA; no backend, no database, no authentication, no payments, no secrets)
- **Has UI:** `yes`
- **Layers:** `has_db: no`, `has_backend: no`, `has_frontend: yes`

## User Request Summary
1. Build a single-page web application (SPA) for a local plumbing service, introducing the business and services with a primary phone-number call-to-action (CTA).
2. Deploy the built site on **GitHub Pages** under a repository subpath on the user's GitHub subdomain (e.g., `https://<username>.github.io/<repo>/`).
3. Ensure full **mobile responsiveness** (including 320px and 390px viewports) and reduced-motion accessibility.
4. Reference brief (`pasted-text.txt`) specifies **Stillwater Plumbing** (Portland, OR) using React, TypeScript, Vite, and Tailwind CSS, featuring:
   - Sticky masthead with mega-menus (Services & Service Areas) and "Call now" pill
   - Pine-green (`#163c36`) hero with WebGL water-ripple portrait, service/area finder, and call/email CTAs
   - Stats row, interactive Services Explorer, "How it works" scroll-progress band, Service Areas SVG river map, Reviews, and Closing band
   - Service & Area detail views, tap-to-call (`tel:`) and `mailto:` links, and SEO/JSON-LD metadata.

## Open Questions for Product Manager (Stage 1)
1. **Business Identity & Contact Details:** Should we use the fictional Stillwater Plumbing (Portland, OR) demo details from the brief as placeholders until the client supplies real business name, phone number, email, and coverage areas?
2. **Routing on GitHub Pages Subpath:** Confirm whether hash routing or SPA fallback routing (`404.html` + `basename`) is preferred for direct URLs on GitHub Pages.

# Damia Technologies — Website V2 Build Spec

**Version 2** shifts from “tech company template” to **operational clarity / diagnostic** positioning. UI and content are both changing.

---

## Strategy: Zip vs In-Place Upgrade

**Recommendation: Tag v1, then upgrade in-place.**

- **Tag (or zip) the current project as v1**  
  - `git tag v1.0` (and optionally `git archive -o damia4-v1.zip HEAD` for a zip).  
  - Keeps a clean restore point without deleting history.

- **Do not delete and rewrite.**  
  - You have working infrastructure: Firebase (packages, marketplace, admin), routing, 40+ insight routes, services/security/MSP/infrastructure/vendor pages.  
  - V2 is mostly: new design system, new copy/IA, scroll fix, and new homepage/shell.  
  - In-place avoids re-implementing auth, Firestore, and forms.

- **If you prefer a zip anyway:**  
  - Create the zip as above, then continue the upgrade in the same repo. No need to “write over and delete the rest.”

---

## 0) Quick UX Fixes

- **“Too ominous / dated / formulaic”**  
  - Fix: Brighter neutral base, softer contrast, calmer type (no all-caps, weight ≤600 for headings), more whitespace, fewer heavy panels.

- **“Clicking a link doesn’t take me to top of page”**  
  - Fix: Router scroll restoration (see below) + optional scroll-to-top on `NavigationEnd`.

- **“Insights cluttered and bulky”**  
  - Fix: Featured (3) + Library, filters (e.g. Continuity, Lifecycle, Vendors, Security), shorter previews, better line length and spacing.

- **“Font is intrusive (yelling)”**  
  - Fix: Restrained weights, line-height 1.2–1.3 headings / 1.6–1.8 body, no all-caps on paragraphs.

---

## 1) Site Map

**Primary nav**  
Home · Approach · Capabilities · Industries · Insights · About · **Book the 20-Minute Call** (primary CTA)

**Approach**  
Anchors: Problems We Diagnose, How It Works, Review, FAQ

**Footer**  
Insights (library) · Privacy Policy · Terms · Sitemap

**Key routes (V2)**  
`/` Home  
`/approach` (Problems We Diagnose, How It Works, Review, FAQ)  
`/capabilities` (services by capability)  
`/industries/businesses`  
`/industries/schools`  
`/operational-review` (paid diagnostic page)  
`/about`  
`/book` (booking + short form)  
`/insights` (library + featured)  
`/insights/:slug`  

Existing routes (security-services, msp-services, packages, marketplace, damtech/admin, etc.) can remain and be linked from Capabilities/Industries as needed.

---

## 2) Homepage Sections (Wireframe + Copy)

- **Sticky header**  
  Left: logo. Middle: Approach, Capabilities, Industries, Insights, About. Right: **Book the 20-Minute Call**.

- **Hero**  
  Label: “Operational clarity for technology-dependent organizations.”  
  H1 (choose one):  
  - A) “Your operational systems are creating friction you can’t see.”  
  - B) “Continuity isn’t luck. It’s infrastructure.”  
  - C) “You don’t need more tools. You need operational clarity.”  
  Subhead must include: *“Damia Technologies designs, deploys, and manages operational technology infrastructure for organizations that depend on efficiency and continuity.”*  
  Primary CTA: Book a 20-Minute Operational Clarity Call.  
  Secondary: See what we diagnose.  
  Micro-trust: Response within 1 business day · NYC-based · Structured review deliverable available.

- **The hidden cost**  
  Headline: “Operational friction hides in plain sight.”  
  Copy: patchwork of networks, devices, POS/payment, cloud, vendor tools → cost shows as slower workflows, unplanned downtime, vendor overlap, security gaps, no lifecycle plan.  
  Layout: 2-column, left copy, right “symptoms” cards.

- **Problems We Diagnose**  
  Headline: “Problems we diagnose (before they become incidents).”  
  Intro: “These are not ‘IT tickets.’ They’re operational failures in slow motion.”  
  Cards: System ownership gaps · Workflow bottlenecks · Integration drift · Lifecycle risk · Security inconsistency · Visibility and recovery.

- **Who We Serve**  
  Headline: “Two environments. One operating standard.”  
  Two cards: **Businesses** (throughput, continuity; e.g. restaurants, franchises) · **Schools & Institutions** (device ecosystems, access, lifecycle).  
  CTAs: View business approach / View school approach.

- **How it works (ladder)**  
  Headline: “A structured ladder—from clarity to lifecycle management.”  
  Steps: 1) Operational Clarity Call (free, 20 min) → 2) Operational Infrastructure Review (paid) → 3) Optimization & Deployment → 4) Lifecycle Management & Support.  
  CTA: Book the 20-Minute Call.

- **Operational Infrastructure Review**  
  Headline: “The Operational Infrastructure Review.”  
  What it is: paid diagnostic → clear map + priorities.  
  Deliverables: environment snapshot, workflow/dependency map, risk/continuity assessment, prioritized recommendations, 30–90 day plan.  
  Timeline: 5–10 business days. Pricing: $750–$1,500.  
  CTA: Request a Review / Start with the Clarity Call.

- **Trust (no fake logos)**  
  Headline: “Proof without theatrics.”  
  Micro case study cards (Context / Findings / Change / Outcome / Timeframe / Scope).  
  Credibility: NYC-based, on-site · Documented environments · Vendor-neutral.

- **Insights preview**  
  Headline: “Operational notes.”  
  Show 3 featured posts. CTA: Explore Insights.

- **Final CTA**  
  “Start with operational clarity.” 20 minutes. Calm diagnosis. Clear next step.  
  Button: Book the 20-Minute Operational Clarity Call.

---

## 3) Design System (V2)

- **Background:** Warm white / off-white (`#fbfbfa`).  
- **Surface:** White, light gray (`#f3f4f6`).  
- **Text:** Near-black (`#0f172a`), muted (`#475569`).  
- **Accent:** Calm blue (`#2563eb`), hover (`#1e40af`).  
- **Typography:**  
  - Headings: modern sans, **max weight 600**, line-height 1.15–1.3, letter-spacing -0.02em.  
  - Body: 16–18px, line-height 1.7, ~60–75 ch line length.  
  - No all-caps for body; avoid “yelling” scale.  
- **Components:** Hero (label + CTA + secondary CTA), diagnostic cards, split audience cards, process timeline, micro case studies, FAQ accordion, CTA band, insights grid (Featured 3).  
- **Interaction:** Scroll-to-top on route change; subtle hovers; 8px spacing scale.

---

## 4) Angular Implementation Notes

- **Scroll:** `provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }))` and optionally `Router.events` → `NavigationEnd` → `window.scrollTo(0, 0)`.
- **SEO:** Per-route Title/Meta; consider SSR/prerender for core pages; JSON-LD (LocalBusiness, Service, FAQ).
- **Lead capture:** Form → backend (rate-limit, Turnstile/spam protection) → CRM or DB; no sensitive data in email.

---

## 5) Cursor Task Order (First Sprint)

1. Global style reset (V2 colors + typography + spacing).  
2. Router scroll restoration (+ scroll-to-top).  
3. New Home layout: Hero, Hidden cost, Problems We Diagnose, Who We Serve, How It Works, Operational Review, Trust, FAQ, CTA.  
4. Nav/footer: Approach, Capabilities, Industries, Insights, About, Book CTA.  
5. Insights redesign: featured (3) + filters + pagination.  
6. SSR/Prerender + metadata + schema (as needed).

---

## 6) FAQ (8–10) — Copy Hints

Do you replace our IT provider? · Do you sell hardware? · Work with existing vendors? · Only need one fix? · What do we get from the Review? · How long does the review take? · Security and sensitive data? · Multi-site? · What happens after the review? · NYC-only?

---

## 7) Lead Magnet Ideas

Operational Continuity Checklist · Vendor Ownership Map Template · Lifecycle Planning Worksheet · Incident Response One-Pager · Operational Stack Inventory Template.

This doc is the single source of truth for V2. Implement in the order above; keep existing routes and backend until explicitly replaced.

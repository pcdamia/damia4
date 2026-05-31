# Damia Back-Office App — Handoff / Kickoff Notes

A planning doc for the new standalone app that will own analytics, AI-generated
marketing material + site feedback, and the CRM — after which the Damia website's
`/admin` page is retired. Written during the v3 website redesign so the context isn't lost.

---

## 1. What this app is

A private, internal back-office tool (not part of the public marketing site) that:

1. **Ingests analytics** from any site — Damia's own GA4 property *and* other/prospect
   sites you point it at (decision: "both").
2. **Generates, via AI**, two things from that analytics + the site itself:
   - **Marketing material** for prospects (format TBD — one-pager / email / deck outline).
   - **Site feedback / audit** (scope TBD — performance, SEO, UX, conversion).
3. **Houses the CRM** migrated out of the website's admin page: leads, quotes, and
   client email outreach (decision: migrate CRM in, then retire admin entirely).

It runs "on the fly" — you open it, point it at a property, get output.

---

## 2. Why standalone (not bolted onto the website admin)

- **Secrets need a backend.** AI generation and the GA4 Data API require API keys /
  service-account credentials. The website is a public, client-side Angular SPA — any
  key placed there ships to the browser. The old admin page never had a backend; this
  feature *requires* one. That alone rules out the admin page.
- **Multi-site by design.** It's a cross-property tool with a different audience (you),
  lifecycle, and deploy cadence than a single client-facing website.
- **Cleaner separation.** Lets the marketing site stay lean (smaller bundle, no weak
  client-side admin auth surface, fewer SSR/prerender hazards).

---

## 3. Architecture (recommended)

**Reuse the existing Firebase project as the shared backend; move only the interface.**

- Firebase project: `damia-ca7bc` (functions region `us-central1`).
- The public website already writes leads/quotes into Firestore and sends mail. Leave
  that untouched — the website keeps capturing leads. The new app becomes a new front
  end + server functions pointed at the **same Firestore**, so "migrating the CRM" is a
  *repoint, not a data migration* (nothing to export; leads keep flowing during the cutover).

**Existing Firestore collections to reuse:**
- `contacts` — contact-form submissions (leads)
- `companies` — company records
- `marketplace_quotes` — quote requests from the Equip flow (name, organisation, items, status, submittedAt)
- `mail` — outbound email queue, consumed by the **Firebase Trigger Email extension**
  (`firestore-send-email`, already installed). Reuse this for outreach — write a doc, it sends.

**Server-side (Firebase Functions, Node) — must not be client-side:**
- AI generation endpoint(s): input = analytics + site metadata → output = marketing
  material + site audit. Keep provider keys in Functions config/secrets.
- GA4 Data API calls (analytics ingestion) using a service account.

**Front end:** recommend another Angular app (reuse your skills + the Lattice & Metal
design tokens in `src/styles/_damia.scss`, logos in `public/assets/logos/v3/`). Host on a
locked-down subdomain (e.g. `app.damiatech.com`) or a separate Firebase Hosting target in
the same project. Gate with Firebase Auth restricted to you/your team.

---

## 4. The one real external dependency: other sites' GA4 access

Damia's own GA4 property is trivial (you own it). Pulling **other** sites' analytics
requires their permission — either they add your service account to their GA4 property,
or you implement Google OAuth so they grant access. This is the main friction in the
"any site" vision; plan for it early.

---

## 5. Suggested build phases (protects the CRM)

1. **Phase 1 — net-new value.** Connect a GA4 property → generate the marketing one-pager
   + site audit. Prove it on Damia's property plus one test/prospect site.
2. **Phase 2 — repoint CRM.** Wire the new app to the same Firestore (`contacts`,
   `companies`, `marketplace_quotes`, `mail`). Match parity with what `/admin` shows today
   (lead list, status changes, templated client email via the `mail` collection).
3. **Phase 3 — retire admin.** Only after CRM parity is confirmed, remove the admin from
   the website (see checklist below). Never retire admin before parity — you'd lose lead
   management and outreach mid-flight.

---

## 6. Admin retirement checklist (changes in the *website* repo, Phase 3)

Remove from `damia4`:
- The `admin` route in `src/app/app.routes.ts`.
- `src/app/features/admin/` (admin.component, `email-dialog.component.ts`,
  `new-item-dialog.component.ts`).
- `src/app/services/analytics.service.ts` (GA4 Data API fetch) — moves to the new app.

Keep on the website:
- `src/app/services/ga-tracking.service.ts` — this fires GA4 `page_view` for the public
  site's own tracking; unrelated to the admin dashboard. Leave it.
- All contact/book/marketplace form write paths (they feed Firestore → the new app).
- The Firebase Trigger Email extension (the new app uses it).

After removal: rebuild, confirm no broken imports, redeploy. Bonus — drops a chunk of the
public bundle and removes browser-only admin code.

---

## 7. Open decisions to make before building

- **AI provider** and prompt design for (a) marketing material and (b) site audit.
- **Output formats** for marketing material: one-page brief? cold email? slide outline? all?
- **Site-feedback scope:** performance / SEO / UX / conversion — which, and how scored?
- **Auth/hosting:** subdomain vs separate target; who can log in.
- **Future:** stays internal-only, or eventually a client-facing login (changes auth + multi-tenant data model).

---

## 8. Reusable assets from the website

- Design system: `src/styles/_damia.scss` (Lattice & Metal tokens, dark default).
- Logos: `public/assets/logos/v3/damia_logo_3_gold.png` / `_platinum.png` (transparent).
- Patterns worth copying: signal-based `ThemeService`, `SeoService` JSON-LD injector,
  the `damia-button` stroke-draw component.
- Early prototypes you started: `public/outreach/` (restaurant flyer drafts) — these are
  gitignored on the website so they don't deploy; they belong in this new app.

---

*Context: produced alongside Damia website v3.0 (Lattice & Metal redesign). The website
itself ships independently of this app; this is the next project.*

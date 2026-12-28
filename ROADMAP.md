# Ibis Labs LLC Website — Living Roadmap

## 1. Current Platform Snapshot
- **Stack:** Next.js 16 (App Router, Turbopack, React 19, Tailwind CSS v4, Framer Motion) on Vercel (`ibislabs.cloud`).
- **Commercial & Live Cloud Lineup:**
  - **Heron HOA** (`https://www.heronhoa.cloud/`) — Community association governance, disclosures & compliance (`Live in Beta`).
  - **Kingfisher** (`https://kingfisher.ibislabs.cloud`) — Lean, audit-ready double-entry accounting, reconciliation & budgeting (`Live`).
  - **Thoth's Notebook** (`https://thoths-notebook.ibislabs.cloud`) — Zero-knowledge Cyber-Egyptian productivity & E2E messaging (`Live`).
  - **Trainer Notebook Pro** (`https://trainer-notebook-pro.ibislabs.cloud`) — Zero-knowledge fitness programming & progress tracking (`Live`).
- **Engineering Showcases & Governance:**
  - **Vector & Motion Portfolio (`/portfolio`):** Custom SVG artwork & interactive instruments (Khepri Scarab Etch, Seshat Chronometer, Thoth Chip Etch, Neheh-Circuit, Obelisk Ritual, 28-asset Vector Vault).
  - **Studio Merch & Headless E-Commerce (`/shop`):** Normalized Shopify, Fourthwall, and PIN-gated Stripe Checkout sandbox (`0510`).
  - **Legal & Security Suite (`/privacy`, `/terms`, `/security`):** Version `2026.12` covering zero-knowledge apps, entity-owned Heron HOA & Kingfisher workspaces, HH-SIG/KF-SIG seals, and temporary professional isolation.

## 2. Active & Upcoming Prioritized Worklist

### Completed Foundation
- [x] Site-wide sticky header & animated cyber hamburger navigation drawer (`components/SiteHeader.tsx`).
- [x] Vector Graphics & Motion Portfolio (`/portfolio`) and homepage gateway showcase.
- [x] Lazy Stripe SDK initialization in `/api/products` and `/api/checkout` for zero-env Vercel builds.
- [x] Add **Kingfisher** to product lineup and global navigation drawer with official Belted Kingfisher emblem.
- [x] Upgrade **Privacy Policy**, **Terms of Service**, and **Security Stance** (and `.txt` mirrors) to Version `2026.12`.
- [x] Hidden knock-gated internal operations countdown tracker (`/ops/iris-countdown`, triple-knock on Kingfisher menu item).
- [x] Unlisted PIN-protected Remote QA & Test Asset Vault (`/qa`) with server-side `HttpOnly` cookie gate, embedded `index.html` tester guides, and 1-click `.zip` / file downloads across all 4 app workspaces.

### P0 — Commercialization & Conversion Readiness (Heron HOA & Kingfisher Launch)
- [x] **Official Rebrand to Heron HOA (`www.heronhoa.cloud`):** Migrated product branding, Great Blue Heron icons, `/heron-hoa` landing page (with 308 redirect from `/hoa-hub`), navigation, and legal/security policies across the entire site.
- [x] **Typography Pairing for Buyer Readability:** Keep `Orbitron` strictly for headings/badges (`--font-display`) and pair `Inter` (`--font-sans`) for paragraphs, product cards, and legal policies.
- [x] **Expand Heron HOA Value Proposition & "Operations Suite" Pairing:** Upgraded homepage Heron HOA copy with WUCIOA / RCW 64.90 readiness, Resale Certificates, time-boxed Realtor/Escrow portals, Private Unit Dossiers, HH-SIG seals, and Kingfisher publishing.
- [x] **Hero Copy & Above-the-Fold CTA Upgrade:** Shifted hero messaging to customer outcomes with direct `Explore Platforms` and `Book a Walkthrough` CTAs, plus a fiduciary trust strip.
- [x] **Separate Commercial Apps from Architecture Demos:** Moved `Headless E-Commerce Sandbox` (`/shop`) out of `Cloud Software Lineup` into `Engineering & Design Showcases` alongside `/portfolio`.
- [ ] **Frictionless Demo Booking & Lead Capture:** Replace raw `mailto:` demo buttons with chosen booking/form flow (Google Calendar Appointment Schedule, Cal.com embed, or on-site Next.js inquiry modal).

### P1 — Product Marketing Pages, Pricing & SEO Discovery
- [x] **Dedicated `/heron-hoa` & `/kingfisher` Product Pages:** Shipped `/heron-hoa` and `/kingfisher` overview & pricing/onboarding pages, wired into `SiteHeader` and `sitemap.ts`; expand next with product screenshots and interactive tour callouts.
- [ ] **SEO OpenGraph Image & JSON-LD Schema:** Update `app/opengraph-image.tsx` subtitle and add `Organization` + `SoftwareApplication` JSON-LD structured data on `/`, `/heron-hoa`, and `/kingfisher`.
- [ ] **Canonical Host Alignment:** Standardize `https://www.ibislabs.cloud` vs `https://ibislabs.cloud` across `metadataBase`, `sitemap.ts`, `robots.ts`, and legal canonical tags.
- [ ] **Trust & Fiduciary Assurance Strip:** Add a concise trust bar on `/` highlighting Google Cloud SOC 2 Type II / ISO 27001 infrastructure, SHA-256 document sealing, zero ad-tracking, and Washington State LLC stewardship.

### P2 — Performance, Payload & Dependency Hardening
- [ ] **Optimize Multi-Megabyte Portfolio SVGs:** Compress or convert embedded raster layers in `public/portfolio-svg/` (`crypto-obelisk-of-istanbul.svg` at 14.5 MB, `iphty-link-duck.svg` at 3.1 MB, `pharaoh-avatar.svg` at 2.2 MB) to cut bandwidth and speed up Vector Vault loads.
- [ ] **Prune Duplicate `portfolio-export/` Bundle & Clean `npm run lint`:** Exclude or archive raw `portfolio-export/` source duplicates from `tsconfig.json` and `eslint.config.mjs`, and fix remaining minor lint items (`app/page.tsx` quotes, `app/shop/page.tsx` background gradient typo).
- [ ] **Dependency Security Audit:** Resolve GitHub Dependabot alerts via targeted `npm audit` / Next.js & transitive package updates.

## 3. Explicitly Deferred Backlog
- [ ] Live production merchandise fulfillment launch on `/shop` (deferred until post-launch Heron HOA & Kingfisher commercial push).
- [ ] Cross-platform live release-version feed pulling public version badges from Heron HOA and Kingfisher endpoints.
- [ ] Case studies & Washington HOA board testimonials section (pending initial 5 WA beta association graduations).

## 4. Archived Roadmaps
- None yet (`docs/roadmaps/archive/YYYY-MM-<topic>.md` will archive completed waves once `ROADMAP.md` exceeds ~120 lines).

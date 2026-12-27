# Ibis Labs LLC Website — Living Roadmap

## 1. Current Platform Snapshot
- **Stack:** Next.js 16 (App Router, Turbopack, React 19, Tailwind CSS v4, Framer Motion) on Vercel (`ibislabs.cloud`).
- **Commercial & Live Cloud Lineup:**
  - **HOA-hub.cloud** (`https://www.hoa-hub.cloud/`) — Community association governance, disclosures & compliance (`Live in Beta`).
  - **Kingfisher** (`https://kingfisher.ibislabs.cloud`) — Lean, audit-ready double-entry accounting, reconciliation & budgeting (`Live`).
  - **Thoth's Notebook** (`https://thoths-notebook.ibislabs.cloud`) — Zero-knowledge Cyber-Egyptian productivity & E2E messaging (`Live`).
  - **Trainer Notebook Pro** (`https://trainer-notebook-pro.ibislabs.cloud`) — Zero-knowledge fitness programming & progress tracking (`Live`).
- **Engineering Showcases & Governance:**
  - **Vector & Motion Portfolio (`/portfolio`):** Custom SVG artwork & interactive instruments (Khepri Scarab Etch, Seshat Chronometer, Thoth Chip Etch, Neheh-Circuit, Obelisk Ritual, 28-asset Vector Vault).
  - **Studio Merch & Headless E-Commerce (`/shop`):** Normalized Shopify, Fourthwall, and PIN-gated Stripe Checkout sandbox (`0510`).
  - **Legal & Security Suite (`/privacy`, `/terms`, `/security`):** Version `2026.12` covering zero-knowledge apps, entity-owned HOA-hub & Kingfisher workspaces, HH-SIG/KF-SIG seals, and temporary professional isolation.

## 2. Active & Upcoming Prioritized Worklist

### Completed Foundation
- [x] Site-wide sticky header & animated cyber hamburger navigation drawer (`components/SiteHeader.tsx`).
- [x] Vector Graphics & Motion Portfolio (`/portfolio`) and homepage gateway showcase.
- [x] Lazy Stripe SDK initialization in `/api/products` and `/api/checkout` for zero-env Vercel builds.
- [x] Add **Kingfisher** to product lineup and global navigation drawer with official Belted Kingfisher emblem.
- [x] Upgrade **Privacy Policy**, **Terms of Service**, and **Security Stance** (and `.txt` mirrors) to Version `2026.12`.
- [x] Hidden knock-gated internal operations countdown tracker (`/ops/iris-countdown`, triple-knock on Kingfisher menu item).

### P0 — Commercialization & Conversion Readiness (HOA-hub.cloud & Kingfisher Launch)
- [ ] **Typography Pairing for Buyer Readability:** Keep `Orbitron` strictly for headings/badges (`--font-display`) and pair a clean sans-serif body font (`Inter` or `Geist`) for paragraphs, product cards, and legal policies so HOA board directors, treasurers, CPAs, and escrow officers can scan effortlessly.
- [ ] **Expand HOA-hub.cloud Value Proposition & "Operations Suite" Pairing:** Replace the 7-word HOA-hub blurb on `/` with concrete buyer outcomes (Washington WUCIOA / RCW 64.90 readiness, Resale Certificates, time-boxed Realtor/Escrow portals, Private Unit Dossiers, HH-SIG e-signatures) and highlight how **HOA-hub + Kingfisher** work together.
- [ ] **Hero Copy & Above-the-Fold CTA Upgrade:** Shift hero messaging from dev-agency technical phrasing ("progressive web applications on Firebase") to customer outcomes ("Governance, accounting, and zero-knowledge software for community associations and small organizations") with direct `Explore Platforms` and `Book a Demo` CTAs.
- [ ] **Frictionless Demo Booking & Lead Capture:** Replace raw `mailto:` demo buttons (which fail silently when visitors lack a configured desktop mail handler) with an on-site Demo Request modal/form (or embedded Cal.com / Google Calendar booking link).
- [ ] **Separate Commercial Apps from Architecture Demos:** Move `Studio Merch & E-commerce (Live Demo)` out of `Current Product Lineup` into an `Engineering & Design Showcases` tier alongside the Vector Portfolio so prospective HOA/accounting buyers see only real commercial SaaS products in the primary lineup.

### P1 — Product Marketing Pages, Pricing & SEO Discovery
- [ ] **Dedicated `/hoa-hub` & `/kingfisher` Product Pages:** Feature tours, screenshots, security/isolation architecture callouts, QuickBooks Desktop/Online migration highlights, and transparent unit-tier pricing / beta onboarding FAQs.
- [ ] **SEO Metadata, OpenGraph & JSON-LD Schema:** Update `app/layout.tsx` and `app/opengraph-image.tsx` descriptions to explicitly name HOA-hub.cloud, Kingfisher, HOA governance, and small-organization accounting; add `Organization` and `SoftwareApplication` JSON-LD structured data.
- [ ] **Canonical Host Alignment:** Standardize `https://www.ibislabs.cloud` vs `https://ibislabs.cloud` across `metadataBase`, `sitemap.ts`, `robots.ts`, and legal canonical tags.
- [ ] **Trust & Fiduciary Assurance Strip:** Add a concise trust bar on `/` highlighting Google Cloud SOC 2 Type II / ISO 27001 infrastructure, SHA-256 document sealing, zero ad-tracking, and Washington State LLC stewardship.

### P2 — Performance, Payload & Dependency Hardening
- [ ] **Optimize Multi-Megabyte Portfolio SVGs:** Compress or convert embedded raster layers in `public/portfolio-svg/` (`crypto-obelisk-of-istanbul.svg` at 14.5 MB, `iphty-link-duck.svg` at 3.1 MB, `pharaoh-avatar.svg` at 2.2 MB) to cut bandwidth and speed up Vector Vault loads.
- [ ] **Prune Duplicate `portfolio-export/` Bundle & Clean `npm run lint`:** Exclude or archive raw `portfolio-export/` source duplicates from `tsconfig.json` and `eslint.config.mjs`, and fix remaining minor lint items (`app/page.tsx` quotes, `app/shop/page.tsx` background gradient typo).
- [ ] **Dependency Security Audit:** Resolve GitHub Dependabot alerts via targeted `npm audit` / Next.js & transitive package updates.

## 3. Explicitly Deferred Backlog
- [ ] Live production merchandise fulfillment launch on `/shop` (deferred until post-launch HOA-hub & Kingfisher commercial push).
- [ ] Cross-platform live release-version feed pulling public version badges from HOA-hub and Kingfisher endpoints.
- [ ] Case studies & Washington HOA board testimonials section (pending initial 5 WA beta association graduations).

## 4. Archived Roadmaps
- None yet (`docs/roadmaps/archive/YYYY-MM-<topic>.md` will archive completed waves once `ROADMAP.md` exceeds ~120 lines).

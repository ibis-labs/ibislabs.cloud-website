import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Heron HOA — Calm HOA Governance & WUCIOA Compliance | Ibis Labs",
  description:
    "Calm, transparent association governance built for self-managed HOAs and Washington WUCIOA (RCW 64.90). Governing documents, time-boxed Realtor/Escrow resale portals, private unit dossiers, and SHA-256 e-signatures at www.heronhoa.cloud.",
  alternates: {
    canonical: "https://ibislabs.cloud/heron-hoa",
  },
};

const CORE_CAPABILITIES = [
  {
    tag: "WUCIOA / RCW 64.90",
    title: "Statutory Governance & Document Vault",
    body: "Organize governing covenants, bylaws, rules, meeting notices, agendas, approved minutes, and maintenance schedules in a clean, searchable workspace backed by 5–7 year archival retention.",
  },
  {
    tag: "Resale & Escrow",
    title: "Time-Boxed Realtor, Buyer & Escrow Portals",
    body: "Grant real estate agents, prospective buyers, and escrow officers strictly read-only, auto-expiring disclosure access (enforced against Google's server clock) while blocking them at the database layer from owner contact rosters, chat, and voting.",
  },
  {
    tag: "Unit Isolation",
    title: "Private Homeowner Unit Dossiers",
    body: "Keep recorded deeds, HO-6 unit insurance certificates, lender/mortgagee records, lease confirmations, and emergency access notes strictly isolated to the unit owner and authorized board officers.",
  },
  {
    tag: "HH-SIG Seals",
    title: "Cryptographic E-Signatures & Consents",
    body: "Collect statutory RCW 64.90 Electronic Notification Consents, Powers of Attorney, and board resolutions sealed with ESIGN/UETA-compliant SHA-256 document hashes and immutable server timestamps.",
  },
  {
    tag: "Operations Suite",
    title: "1-Click Kingfisher Financial Publishing",
    body: "Authorize your treasurer, bookkeeper, or CPA to publish signed Month-End Financial Packets and Proposed Annual Budgets directly from Kingfisher into Heron HOA's member financial dashboard.",
  },
  {
    tag: "Fiduciary Security",
    title: "Entity-Owned Continuity & Access Controls",
    body: "Association records belong to your HOA — never locked in a departing board member's personal inbox. Protected by Google Cloud AES-256 encryption, idle session timeouts, and admin-gated support toggles.",
  },
];

const ROLE_TIERS = [
  {
    role: "HOA Admin & Board Officers",
    scope:
      "Full stewardship over governance records, statutory notices, maintenance schedules, unit dossiers, and instant revocation of temporary professional access grants.",
  },
  {
    role: "Homeowners & Association Members",
    scope:
      "24/7 self-service access to budgets, financial packets, governing documents, meeting archives, payment instructions, and their own private unit dossier.",
  },
  {
    role: "Bookkeeper / CPA Publisher",
    scope:
      "Scoped financial role authorized to inspect accounting archives and publish cryptographically sealed Month-End Packets and Budgets from Kingfisher.",
  },
  {
    role: "Realtors, Buyers & Escrow (Time-Boxed)",
    scope:
      "Read-only disclosure view for Unit Resale Certificates, governing docs, and financials during active transactions — zero access to neighbor dossiers or private member directories.",
  },
];

export default function HeronHoaProductPage() {
  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-16 lg:p-24 relative selection:bg-cyber-cyan selection:text-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      {/* Breadcrumb */}
      <div className="w-full max-w-5xl mb-10 flex items-center justify-between text-xs font-display">
        <Link
          href="/"
          className="text-cyber-cyan hover:drop-shadow-[0_0_6px_rgba(31,170,254,0.9)] uppercase tracking-widest transition-all"
        >
          ← Ibis Labs Lineup
        </Link>
        <span className="text-gray-500 uppercase tracking-widest hidden sm:inline">
          Ibis Labs Operations Suite · Heron HOA
        </span>
      </div>

      {/* Hero */}
      <header className="w-full max-w-4xl text-center flex flex-col items-center mb-20">
        <div className="flex items-center gap-5 mb-6">
          <Image
            src="/heron-hoa-sentinel.png"
            alt="Heron HOA Great Blue Heron sentinel"
            width={84}
            height={112}
            className="drop-shadow-[0_0_24px_rgba(31,170,254,0.32)] object-contain"
          />
          <div className="text-left">
            <span className="font-display text-[10px] uppercase tracking-[0.22em] text-cyber-cyan border border-cyber-cyan/50 bg-cyber-cyan/10 px-2.5 py-1 rounded inline-block mb-1.5">
              Live in Beta · WA State Founding Cohort
            </span>
            <p className="text-xs text-gray-400">
              Heron HOA · www.heronhoa.cloud
            </p>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.12em] uppercase text-white mb-5 leading-tight">
          Heron HOA — Calm Governance &amp; Transparency
        </h1>

        <p className="text-gray-300 text-base md:text-lg max-w-3xl leading-relaxed mb-8">
          Purpose-built for self-managed condominium, townhome, and homeowner associations that want modern statutory organization without $500+/month enterprise property-management bloat. Keep boards aligned, homeowners informed, and resale disclosures effortless.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-display">
          <a
            href="https://www.heronhoa.cloud/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-cyber-cyan bg-cyber-cyan text-black hover:bg-cyber-cyan/90 px-6 py-3 rounded uppercase tracking-widest font-bold transition-all shadow-[0_0_24px_rgba(31,170,254,0.4)]"
          >
            Launch Heron HOA ↗
          </a>
          <a
            href="mailto:pete@ibislabs.cloud?subject=Heron%20HOA%20Founding%20Cohort%20%2F%20Walkthrough&body=Hi%20Pete%2C%0A%0AWe%27d%20like%20to%20learn%20more%20about%20Heron%20HOA%20(www.heronhoa.cloud)%20for%20our%20association.%0A%0AAssociation%20Name%3A%20%0ACity%20%2F%20State%3A%20%0ANumber%20of%20Units%3A%20%0AYour%20Board%20Role%3A%20%0APreferred%20Time%20for%20a%2015-Min%20Walkthrough%3A%20%0A"
            className="border border-cyber-cyan/70 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan px-6 py-3 rounded uppercase tracking-widest font-bold transition-all"
          >
            Apply for Free WA Beta / Demo
          </a>
          <Link
            href="/kingfisher"
            className="border border-gray-700 hover:border-cyber-cyan text-gray-200 hover:text-cyber-cyan px-5 py-3 rounded uppercase tracking-widest transition-colors"
          >
            Pair with Kingfisher Accounting →
          </Link>
        </div>
      </header>

      {/* Core Capabilities Grid */}
      <section className="w-full max-w-5xl mb-20">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.16em] text-white mb-2">
            Built for Real Board Responsibilities
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Every workflow is designed around continuity when volunteer boards rotate, units sell, and statutory inspection requests arrive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="border border-gray-800 hover:border-cyber-cyan/70 bg-black/60 p-6 rounded transition-all hover:shadow-[0_0_24px_rgba(31,170,254,0.16)] flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-[10px] uppercase tracking-widest text-cyber-cyan border border-cyber-cyan/40 bg-cyber-cyan/5 px-2 py-0.5 rounded inline-block mb-3">
                  {cap.tag}
                </span>
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2.5 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {cap.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-Layered Role Isolation */}
      <section className="w-full max-w-5xl mb-20 border border-gray-800 bg-black/70 rounded-lg p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6 mb-8">
          <div>
            <span className="font-display text-[10px] uppercase tracking-[0.22em] text-cyber-cyan block mb-2">
              Database-Enforced Segregation
            </span>
            <h2 className="text-xl md:text-2xl uppercase tracking-[0.15em] text-white">
              Four Distinct Portals, Zero Data Bleed
            </h2>
          </div>
          <Link
            href="/security"
            className="font-display text-xs text-cyber-cyan hover:underline uppercase tracking-widest shrink-0"
          >
            Read Full Security Stance →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ROLE_TIERS.map((tier) => (
            <div key={tier.role} className="border-l-2 border-cyber-cyan pl-4 space-y-1.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {tier.role}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {tier.scope}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Commercialization & Founding Beta Pricing Section */}
      <section id="pricing" className="w-full max-w-5xl mb-20">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.16em] text-white mb-2">
            Transparent Pricing &amp; Founding Beta Program
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Right-sized for small and mid-sized self-managed communities — no per-document junk fees, no long-term lock-in, and full ownership of your association&apos;s records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tier 1: Founding Beta */}
          <div className="border-2 border-cyber-cyan bg-cyber-cyan/5 p-8 rounded-lg shadow-[0_0_32px_rgba(31,170,254,0.18)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-display text-xs uppercase tracking-widest text-cyber-cyan font-bold">
                  Washington Founding Cohort
                </span>
                <span className="font-display text-[10px] border border-cyber-cyan text-cyber-cyan px-2 py-0.5 rounded uppercase">
                  5 Spots Open
                </span>
              </div>
              <div className="font-display text-3xl font-bold text-white mb-2">
                $0 <span className="text-sm font-normal text-gray-400">/ Beta Period</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                For 5 small-to-medium Washington State HOAs or condo associations looking to modernize governance on Heron HOA and help shape our commercial 1.0 roadmap.
              </p>
              <ul className="space-y-2.5 text-sm text-gray-200 mb-8">
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>White-glove document vault &amp; unit roster onboarding with Principal Peter Blunk</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>Full WUCIOA / RCW 64.90 consent, e-signature &amp; Realtor disclosure portals</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>Locked-in Founding Association discount upon commercial release</span>
                </li>
              </ul>
            </div>
            <a
              href="mailto:pete@ibislabs.cloud?subject=WA%20Founding%20Heron%20HOA%20Beta%20Application&body=Hi%20Pete%2C%0A%0AOur%20Washington%20association%20is%20interested%20in%20joining%20the%20Heron%20HOA%20Founding%20Cohort.%0A%0AAssociation%20Name%3A%20%0ACity%3A%20%0AUnit%20Count%3A%20%0AContact%20Name%20%26%20Phone%3A%20%0A"
              className="w-full text-center font-display text-xs border border-cyber-cyan bg-cyber-cyan text-black hover:bg-cyber-cyan/90 py-3 rounded uppercase tracking-widest font-bold transition-all"
            >
              Claim a Founding WA Beta Spot
            </a>
          </div>

          {/* Tier 2: Standard Commercial Preview */}
          <div className="border border-gray-700 bg-black/60 p-8 rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-display text-xs uppercase tracking-widest text-gray-200 font-bold">
                  Standard Association Plan
                </span>
                <span className="font-display text-[10px] border border-gray-600 text-gray-300 px-2 py-0.5 rounded uppercase">
                  Commercial Rollout
                </span>
              </div>
              <div className="font-display text-2xl font-bold text-white mb-2">
                Simple Flat Tiers <span className="text-sm font-normal text-gray-400">by Unit Count</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Predictable monthly or annual association pricing built for 6-unit townhomes up to 150+ unit communities — with optional bundled savings alongside Kingfisher accounting.
              </p>
              <ul className="space-y-2.5 text-sm text-gray-300 mb-8">
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>Unlimited homeowner accounts, board roles &amp; time-boxed Realtor/CPA guests</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>5–7 year statutory record retention &amp; HH-SIG cryptographic audit ledgers</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-cyber-cyan">▹</span>
                  <span>Optional Operations Suite bundle with Kingfisher double-entry accounting</span>
                </li>
              </ul>
            </div>
            <a
              href="mailto:pete@ibislabs.cloud?subject=Heron%20HOA%20Commercial%20Pricing%20%26%20Demo&body=Hi%20Pete%2C%0A%0AWe%27d%20like%20commercial%20pricing%20details%20and%20a%20demo%20of%20Heron%20HOA%20(and%2For%20the%20Kingfisher%20bundle).%0A%0AAssociation%20Name%3A%20%0AState%3A%20%0AUnit%20Count%3A%20%0A"
              className="w-full text-center font-display text-xs border border-cyber-cyan/70 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 py-3 rounded uppercase tracking-widest font-bold transition-all"
            >
              Request Quote &amp; Live Walkthrough
            </a>
          </div>
        </div>
      </section>

      {/* Operations Suite Cross-Sell Banner */}
      <section className="w-full max-w-5xl border border-cyber-cyan/50 bg-cyber-cyan/5 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Image
            src="/kingfisher-icon-192.png"
            alt="Kingfisher emblem"
            width={52}
            height={52}
            className="rounded-lg shrink-0"
          />
          <div>
            <p className="font-display text-xs uppercase tracking-widest text-cyber-cyan mb-1">
              Better Together · Ibis Labs Operations Suite
            </p>
            <p className="text-sm text-gray-200 leading-relaxed">
              Need clean HOA books, bank reconciliation, and annual budgets without QuickBooks bloat? Pair Heron HOA with <strong>Kingfisher</strong>.
            </p>
          </div>
        </div>
        <Link
          href="/kingfisher"
          className="shrink-0 font-display text-xs border border-cyber-cyan bg-black hover:bg-cyber-cyan hover:text-black text-cyber-cyan px-5 py-2.5 rounded uppercase tracking-widest transition-colors"
        >
          Explore Kingfisher →
        </Link>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Kingfisher — Lean Double-Entry Accounting for HOAs, Small Businesses & Nonprofits | Ibis Labs",
  description:
    "All the accounting you need, and none of what you don't. Simple, audit-ready double-entry books, 12-month budgets, bank reconciliation, 1099-NECs, and QuickBooks migration by Ibis Labs LLC.",
  alternates: {
    canonical: "https://ibislabs.cloud/kingfisher",
  },
};

const KINGFISHER_FEATURES = [
  {
    tag: "Calm Hubs",
    title: "One-Task-at-a-Time Double-Entry Books",
    body: "Dedicated activity hubs for Bank, Bills, Members/Customers, Vendors, Recurring Dues, and Reports — powered by a strict integer-cents double-entry engine with immutable void/reverse audit trails.",
  },
  {
    tag: "Annual Budgets",
    title: "Guided 12-Month Budget Builder & PDFs",
    body: "Build your annual budget in two guided steps pre-filled from prior actuals or member dues. Export 12-Month Landscape, Quarterly Portrait, and Monthly Average Summary PDFs plus Budget vs. Actual drilldowns.",
  },
  {
    tag: "Audit Vault",
    title: "Bank Reconciliation & Statement Splitting",
    body: "Reconcile Operating Checking, Reserve Savings, and Undeposited Funds check batches cleanly. Split combined bank PDFs and drop sealed monthly packets straight into your Unified Audit Vault.",
  },
  {
    tag: "Board & Tax PDFs",
    title: "1-Page Financial Statements & 1099-NECs",
    body: "Generate crisp 1-page Balance Sheets, Income & Expense (P&L) statements, Member/Donor Statements, Deposit Summaries, and contractor 1099-NEC threshold summaries ready for board packets or tax filing.",
  },
  {
    tag: "QB Migration",
    title: "QuickBooks Desktop & Online Importers",
    body: "Migrate off expensive legacy subscriptions with native QuickBooks Desktop (.xlsx, .iif, Multi-Year Trial Balance) and QuickBooks Online importers — plus a Guided Duplicate-Category Scanner & Merge tool.",
  },
  {
    tag: "CPA & HOA-hub",
    title: "Time-Boxed CPA Access & KF-SIG Publishing",
    body: "Grant your CPA or bookkeeper auto-expiring month-end or year-end review access, and publish SHA-256 signed Month-End Financial Packets and Proposed Budgets directly to HOA-hub.cloud.",
  },
];

const ORGANIZATION_PROFILES = [
  {
    title: "HOAs & Condo Associations",
    points: [
      "1-click batch monthly or bi-monthly member assessment billing",
      "Undeposited Funds virtual desk drawer for paper check deposit slips",
      "Operating vs. Reserve Savings tracking & board-ready monthly audit packets",
    ],
  },
  {
    title: "Very Small Businesses",
    points: [
      "Clean customer invoicing, memorized vendor bills & tax set-asides",
      "Vendor W-9 & 1099-NEC contractor tracking without ERP menu clutter",
      "Spotlight-style instant search across dollar amounts, dates & check numbers",
    ],
  },
  {
    title: "Small Nonprofits (501(c)(3) / (c)(4))",
    points: [
      "Donor, grant & membership dues tracking with printable contribution statements",
      "Transparent board financial reports & annual budget vs. actual oversight",
      "Audit-ready immutable ledger history when volunteer treasurers hand off the baton",
    ],
  },
];

export default function KingfisherProductPage() {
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
          Ibis Labs Operations Suite · Lean Accounting
        </span>
      </div>

      {/* Hero */}
      <header className="w-full max-w-4xl text-center flex flex-col items-center mb-20">
        <div className="flex items-center gap-4 mb-6">
          <Image
            src="/kingfisher-icon-192.png"
            alt="Kingfisher Belted Kingfisher emblem"
            width={68}
            height={68}
            className="rounded-xl border border-cyber-cyan/50 shadow-[0_0_28px_rgba(31,170,254,0.28)]"
          />
          <div className="text-left">
            <span className="font-display text-[10px] uppercase tracking-[0.22em] text-cyber-cyan border border-cyber-cyan/50 bg-cyber-cyan/10 px-2.5 py-1 rounded inline-block mb-1.5">
              Live in Production · v1.1
            </span>
            <p className="text-xs text-gray-400">
              Belted Kingfisher Sentinel · kingfisher.ibislabs.cloud
            </p>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.12em] uppercase text-white mb-5 leading-tight">
          All the Accounting You Need. None of What You Don&apos;t.
        </h1>

        <p className="text-gray-300 text-base md:text-lg max-w-3xl leading-relaxed mb-8">
          Kingfisher delivers calm, audit-ready double-entry bookkeeping for HOAs, very small businesses, and nonprofits tired of bloated enterprise accounting suites, annual subscription price hikes, and fragile spreadsheets.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-display">
          <a
            href="https://kingfisher.ibislabs.cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-cyber-cyan bg-cyber-cyan text-black hover:bg-cyber-cyan/90 px-6 py-3 rounded uppercase tracking-widest font-bold transition-all shadow-[0_0_24px_rgba(31,170,254,0.4)]"
          >
            Launch Kingfisher ↗
          </a>
          <a
            href="mailto:pete@ibislabs.cloud?subject=Kingfisher%20Walkthrough%20%26%20QuickBooks%20Migration&body=Hi%20Pete%2C%0A%0AI%27d%20like%20a%20walkthrough%20of%20Kingfisher%20for%20our%20organization.%0A%0AOrganization%20Name%3A%20%0AType%20(HOA%20%2F%20Small%20Business%20%2F%20Nonprofit)%3A%20%0ACurrent%20Accounting%20Tool%20(QuickBooks%20Desktop%20%2F%20QBO%20%2F%20Spreadsheet)%3A%20%0APreferred%20Walkthrough%20Time%3A%20%0A"
            className="border border-cyber-cyan/70 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan px-6 py-3 rounded uppercase tracking-widest font-bold transition-all"
          >
            Book Walkthrough / Migration Help
          </a>
          <Link
            href="/hoa-hub"
            className="border border-gray-700 hover:border-cyber-cyan text-gray-200 hover:text-cyber-cyan px-5 py-3 rounded uppercase tracking-widest transition-colors"
          >
            Explore HOA-hub Governance →
          </Link>
        </div>
      </header>

      {/* Core Capabilities Grid */}
      <section className="w-full max-w-5xl mb-20">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.16em] text-white mb-2">
            Precision Books Without the Bloat
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Backed by a 28-test core double-entry math verification suite, Belted Kingfisher Day Mode &amp; Tactical Dark Mode, and Google Cloud AES-256 storage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KINGFISHER_FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="border border-gray-800 hover:border-cyber-cyan/70 bg-black/60 p-6 rounded transition-all hover:shadow-[0_0_24px_rgba(31,170,254,0.16)] flex flex-col justify-between"
            >
              <div>
                <span className="font-display text-[10px] uppercase tracking-widest text-cyber-cyan border border-cyber-cyan/40 bg-cyber-cyan/5 px-2 py-0.5 rounded inline-block mb-3">
                  {feat.tag}
                </span>
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2.5 leading-snug">
                  {feat.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feat.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tailored Entity Profiles */}
      <section className="w-full max-w-5xl mb-20 border border-gray-800 bg-black/70 rounded-lg p-8 md:p-10">
        <div className="mb-8 border-b border-gray-800 pb-5">
          <span className="font-display text-[10px] uppercase tracking-[0.22em] text-cyber-cyan block mb-2">
            Entity-Aware Workflows
          </span>
          <h2 className="text-xl md:text-2xl uppercase tracking-[0.15em] text-white">
            Adapts to Your Organization Type
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ORGANIZATION_PROFILES.map((prof) => (
            <div key={prof.title} className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyber-cyan">
                {prof.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-300">
                {prof.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 leading-relaxed">
                    <span className="text-cyber-cyan shrink-0">▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial Onboarding & Pricing Philosophy */}
      <section id="pricing" className="w-full max-w-5xl mb-20">
        <div className="border border-cyber-cyan/60 bg-black/80 rounded-lg p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-4">
            <span className="font-display text-[10px] uppercase tracking-[0.22em] text-cyber-cyan border border-cyber-cyan/40 bg-cyber-cyan/10 px-2.5 py-1 rounded inline-block">
              Fair, Predictable SaaS Pricing
            </span>
            <h2 className="text-xl md:text-2xl uppercase tracking-[0.14em] text-white">
              Stop Paying $1,100+/Year for Accounting Menus You Never Touch
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Kingfisher is built around a straightforward, small-organization subscription — with guided QuickBooks Desktop &amp; Online migration support directly from Ibis Labs LLC and discounted bundling when paired with{" "}
              <Link href="/hoa-hub" className="text-cyber-cyan hover:underline">
                HOA-hub.cloud
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col gap-3 text-xs font-display">
            <a
              href="https://kingfisher.ibislabs.cloud"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center border border-cyber-cyan bg-cyber-cyan text-black hover:bg-cyber-cyan/90 py-3 px-4 rounded uppercase tracking-widest font-bold transition-all"
            >
              Create Account / Sign In ↗
            </a>
            <a
              href="mailto:pete@ibislabs.cloud?subject=Kingfisher%20Pricing%20%26%20QuickBooks%20Migration&body=Hi%20Pete%2C%0A%0AWe%27d%20like%20pricing%20and%20onboarding%20details%20for%20Kingfisher.%0A%0AOrganization%3A%20%0ACurrent%20Accounting%20Setup%3A%20%0A"
              className="w-full text-center border border-cyber-cyan/60 hover:border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10 py-3 px-4 rounded uppercase tracking-widest transition-all"
            >
              Ask About Migration &amp; Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Operations Suite Cross-Sell Banner */}
      <section className="w-full max-w-5xl border border-gray-800 bg-black/60 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Image
            src="/HOA-hub-icon-512x512.png"
            alt="HOA-hub Great Blue Heron emblem"
            width={52}
            height={52}
            className="rounded-lg shrink-0"
          />
          <div>
            <p className="font-display text-xs uppercase tracking-widest text-cyber-cyan mb-1">
              Running an HOA or Condo Board?
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              Publish signed Month-End Financial Packets and Proposed Budgets directly from Kingfisher into <strong>HOA-hub.cloud</strong> for homeowners, Realtors, and escrow disclosures.
            </p>
          </div>
        </div>
        <Link
          href="/hoa-hub"
          className="shrink-0 font-display text-xs border border-cyber-cyan bg-black hover:bg-cyber-cyan hover:text-black text-cyber-cyan px-5 py-2.5 rounded uppercase tracking-widest transition-colors"
        >
          Explore HOA-hub.cloud →
        </Link>
      </section>
    </main>
  );
}

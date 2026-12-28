import Link from "next/link";
import Image from "next/image";
import AnimatedLogo from "@/components/AnimatedLogo";
import StewardshipCounter from "@/components/StewardshipCounter";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 md:p-24 relative selection:bg-cyber-cyan selection:text-black">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      {/* --- HERO SECTION --- */}
      <section className="flex flex-col items-center text-center mb-20 w-full max-w-4xl">
        <div className="relative w-56 h-56 md:w-80 md:h-80 mb-12 mx-auto flex items-center justify-center">
          <AnimatedLogo />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-white uppercase mb-2">
          Ibis Labs LLC
        </h1>

        <p className="font-display text-cyber-cyan/90 text-sm md:text-lg tracking-[0.22em] uppercase mb-6">
          Digital Stewardship &amp; Architecture
        </p>

        <p className="text-gray-300 text-base md:text-lg max-w-2xl leading-relaxed mb-8">
          Purpose-built association governance, lean double-entry accounting, and zero-knowledge productivity software for community associations, small organizations, and independent professionals — engineered on SOC 2 Type II &amp; ISO 27001 Google Cloud infrastructure.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-display">
          <a
            href="#products"
            className="border border-cyber-cyan bg-cyber-cyan/15 hover:bg-cyber-cyan hover:text-black text-cyber-cyan px-6 py-3 rounded uppercase tracking-widest font-bold transition-all shadow-[0_0_20px_rgba(31,170,254,0.28)]"
          >
            Explore Platforms ↓
          </a>
          <a
            href="#contact"
            className="border border-gray-600 hover:border-cyber-cyan text-gray-200 hover:text-cyber-cyan px-6 py-3 rounded uppercase tracking-widest transition-colors"
          >
            Book a Walkthrough
          </a>
        </div>
      </section>

      {/* --- MANIFESTO SECTION --- */}
      <section className="w-full max-w-2xl mb-24 relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyber-cyan to-cyber-cyan opacity-50 group-hover:opacity-80 transition duration-500 blur rounded-lg" />

        <div className="relative bg-black border border-gray-600 p-8 md:p-12 rounded-lg shadow-[0_0_50px_-12px_rgba(0,255,255,0.1)]">
          <h2 className="text-2xl text-cyber-cyan mb-6 uppercase tracking-widest border-b border-gray-800 pb-2 inline-block">
            Core Values
          </h2>

          <ul className="flex flex-col gap-4 mb-8 text-gray-300 text-sm md:text-base leading-relaxed">
            <li className="flex items-start">
              <span className="text-cyber-cyan mr-2.5 mt-0.5">▹</span>
              <span><strong className="text-white">Trustworthiness</strong> — The baseline of every relationship we build.</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyber-cyan mr-2.5 mt-0.5">▹</span>
              <span><strong className="text-white">Uncompromising Integrity</strong> — Doing things the right way, every single time, without exception.</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyber-cyan mr-2.5 mt-0.5">▹</span>
              <span><strong className="text-white">Focused Execution</strong> — Eliminating the noise, locking in on the target, and delivering.</span>
            </li>
            <li className="flex items-start">
              <span className="text-cyber-cyan mr-2.5 mt-0.5">▹</span>
              <span><strong className="text-white">Faith in The Grind</strong> — Embracing the daily discipline required to achieve elite results.</span>
            </li>
          </ul>

          <hr className="border-gray-800 my-6" />

          <blockquote className="border-l-2 border-cyber-cyan pl-4 italic text-base md:text-lg text-gray-100">
            &ldquo;A successful outcome is not a question of <span className="text-cyber-cyan font-bold font-display">IF</span>, but <span className="text-cyber-cyan font-bold font-display">WHEN</span>.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* --- COMMERCIAL PRODUCT LINEUP --- */}
      <section id="products" className="w-full max-w-5xl scroll-mt-24">
        <div className="text-center mb-8 space-y-2">
          <h3 className="text-gray-100 uppercase tracking-widest text-lg md:text-2xl">
            Cloud Software Lineup
          </h3>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Top-tier professional platforms at a price point that makes sense — from the{" "}
            <span className="text-white font-medium">Ibis Labs Operations Suite</span> (Heron HOA + Kingfisher) to zero-knowledge personal &amp; coaching workspaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Heron HOA */}
          <div className="group border border-cyber-cyan ring-1 ring-cyber-cyan/40 ring-offset-2 ring-offset-black bg-black/50 p-6 rounded hover:ring-2 hover:ring-cyber-cyan hover:shadow-[0_0_28px_rgba(0,255,255,0.35)] transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4 gap-2">
                <Link href="/heron-hoa" className="flex items-center gap-3">
                  <Image src="/heron-hoa-icon-128.png" alt="Heron HOA Great Blue Heron logo" width={38} height={38} className="rounded" />
                  <h4 className="text-lg sm:text-xl text-white group-hover:text-cyber-cyan transition-colors">
                    Heron HOA
                  </h4>
                </Link>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Founding Beta
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Calm HOA governance, statutory record keeping, and member transparency tailored for self-managed associations and Washington WUCIOA (RCW 64.90). Centralize governing docs, private unit dossiers, SHA-256 e-signatures, and time-boxed Realtor &amp; Escrow resale disclosure portals.
              </p>
              <div className="mt-3 border border-cyber-cyan/30 bg-cyber-cyan/5 rounded px-3 py-2 text-xs text-cyber-cyan leading-relaxed">
                <span className="font-bold">Washington Founding Cohort:</span> Onboarding 5 small-to-medium WA associations free with guided setup. Pairs natively with Kingfisher financial packet publishing.
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-display">
              <div className="flex items-center gap-2">
                <Link
                  href="/heron-hoa"
                  className="text-cyber-cyan border border-cyber-cyan/60 hover:bg-cyber-cyan hover:text-black px-2.5 py-1 rounded tracking-wider uppercase transition-colors"
                >
                  Overview &amp; Pricing
                </Link>
                <a
                  href="mailto:pete@ibislabs.cloud?subject=Heron%20HOA%20Demo%20Request&body=Hi%20Pete%2C%0A%0AI%27d%20like%20to%20schedule%20a%20walkthrough%20for%20Heron%20HOA%20(www.heronhoa.cloud).%0A%0A---%20Association%20%2F%20Contact%20Info%20---%0AName%3A%20%0AAssociation%20Name%20%26%20Unit%20Count%3A%20%0APhone%3A%20%0AEmail%3A%20%0A"
                  className="text-gray-300 hover:text-cyber-cyan border border-gray-700 hover:border-cyber-cyan/60 px-2.5 py-1 rounded tracking-wider uppercase transition-colors"
                >
                  Demo
                </a>
              </div>
              <a
                href="https://www.heronhoa.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyber-cyan hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all"
              >
                <span className="tracking-wider uppercase">Launch</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Card 2: Kingfisher */}
          <div className="group border border-cyber-cyan ring-1 ring-cyber-cyan/40 ring-offset-2 ring-offset-black bg-black/50 p-6 rounded hover:ring-2 hover:ring-cyber-cyan hover:shadow-[0_0_28px_rgba(0,255,255,0.35)] transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4 gap-2">
                <Link href="/kingfisher" className="flex items-center gap-3">
                  <Image src="/kingfisher-icon-192.png" alt="Kingfisher Belted Kingfisher logo" width={38} height={38} className="rounded" />
                  <h4 className="text-lg sm:text-xl text-white group-hover:text-cyber-cyan transition-colors">
                    Kingfisher
                  </h4>
                </Link>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Live · v1.1
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Lean, audit-ready double-entry accounting for HOAs, very small businesses, and nonprofits — all the accounting you need, and none of what you don&apos;t. Guided 12-month budget builder, bank statement reconciliation &amp; Audit Vault packets, board-ready PDFs, and native QuickBooks migration.
              </p>
              <div className="mt-3 border border-cyber-cyan/30 bg-cyber-cyan/5 rounded px-3 py-2 text-xs text-cyber-cyan leading-relaxed">
                <span className="font-bold">Operations Suite Ready:</span> Use standalone or publish signed Month-End Financial Packets &amp; Proposed Budgets directly into Heron HOA.
              </div>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-display">
              <div className="flex items-center gap-2">
                <Link
                  href="/kingfisher"
                  className="text-cyber-cyan border border-cyber-cyan/60 hover:bg-cyber-cyan hover:text-black px-2.5 py-1 rounded tracking-wider uppercase transition-colors"
                >
                  Overview &amp; Pricing
                </Link>
                <a
                  href="mailto:pete@ibislabs.cloud?subject=Kingfisher%20Walkthrough%20Request&body=Hi%20Pete%2C%0A%0AI%27d%20like%20to%20schedule%20a%20walkthrough%20for%20Kingfisher.%0A%0A---%20Organization%20Info%20---%0AName%3A%20%0AOrganization%20Type%20(HOA%20%2F%20Small%20Business%20%2F%20Nonprofit)%3A%20%0ACurrent%20Books%20(QuickBooks%20%2F%20Spreadsheet%20%2F%20New)%3A%20%0A"
                  className="text-gray-300 hover:text-cyber-cyan border border-gray-700 hover:border-cyber-cyan/60 px-2.5 py-1 rounded tracking-wider uppercase transition-colors"
                >
                  Demo
                </a>
              </div>
              <a
                href="https://kingfisher.ibislabs.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyber-cyan hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all"
              >
                <span className="tracking-wider uppercase">Launch</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Card 3: Thoth's Notebook */}
          <a
            href="https://thoths-notebook.ibislabs.cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-cyber-cyan ring-1 ring-cyber-cyan/40 ring-offset-2 ring-offset-black bg-black/50 p-6 rounded hover:ring-2 hover:ring-cyber-cyan hover:shadow-[0_0_28px_rgba(0,255,255,0.35)] active:scale-[0.98] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4 gap-2">
                <div className="flex items-center gap-3">
                  <Image src="/thoth-icon-192x192.png" alt="Thoth's Notebook logo" width={38} height={38} className="rounded" />
                  <h4 className="text-lg sm:text-xl text-white group-hover:text-cyber-cyan transition-colors">
                    Thoth&apos;s Notebook
                  </h4>
                </div>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Live
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Zero-knowledge Cyber-Egyptian productivity suite: tasks, daily recurring rituals, client-side encrypted notes, E2E encrypted messaging, and a complete personal workout system.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-800/80 flex items-center justify-end gap-1 text-xs font-display text-cyber-cyan group-hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all">
              <span className="tracking-wider uppercase">Launch</span>
              <span>↗</span>
            </div>
          </a>

          {/* Card 4: Trainer Notebook Pro */}
          <div className="group border border-cyber-cyan ring-1 ring-cyber-cyan/40 ring-offset-2 ring-offset-black bg-black/50 p-6 rounded hover:ring-2 hover:ring-cyber-cyan hover:shadow-[0_0_28px_rgba(0,255,255,0.35)] transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4 gap-2">
                <div className="flex items-center gap-3">
                  <Image src="/trainer-notebook-pro-icon-512.png" alt="Trainer Notebook Pro logo" width={38} height={38} className="rounded bg-white p-0.5" />
                  <h4 className="text-lg sm:text-xl text-white group-hover:text-cyber-cyan transition-colors">
                    Trainer Notebook Pro
                  </h4>
                </div>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Live
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Zero-knowledge fitness coaching platform for trainers and clients, as well as individual athletes and training groups — program workouts, log sessions, and track strength progress privately.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-gray-800/80 flex items-center justify-between gap-2 text-xs font-display">
              <a
                href="mailto:pete@ibislabs.cloud?subject=Trainer%20Notebook%20Pro%20Demo%20Request&body=Hi%20Pete%2C%0A%0AI%27d%20like%20to%20schedule%20a%20demo%20for%20Trainer%20Notebook%20Pro.%0A%0A---%20My%20Information%20---%0AName%3A%20%0APhone%3A%20%0AEmail%3A%20%0A"
                className="text-gray-300 hover:text-cyber-cyan border border-gray-700 hover:border-cyber-cyan/60 px-2.5 py-1 rounded tracking-wider uppercase transition-colors"
              >
                Schedule a Demo
              </a>
              <a
                href="https://trainer-notebook-pro.ibislabs.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyber-cyan hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all"
              >
                <span className="tracking-wider uppercase">Launch</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Fiduciary & Infrastructure Trust Strip */}
        <div className="mt-6 border border-gray-800 bg-black/60 rounded p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <span className="text-cyber-cyan">▹</span>
            <span>SOC 2 Type II &amp; ISO 27001 Google Cloud</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyber-cyan">▹</span>
            <span>HH-SIG / KF-SIG SHA-256 Document Seals</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyber-cyan">▹</span>
            <span>Zero Ad-Tracking or Data Monetization</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyber-cyan">▹</span>
            <span>Washington State LLC · Burien, WA</span>
          </div>
        </div>
      </section>

      {/* --- ENGINEERING & INTERACTIVE DESIGN SHOWCASES --- */}
      <section id="portfolio-showcase" className="w-full max-w-5xl mt-24 scroll-mt-24">
        <h3 className="text-center text-gray-100 mb-3 uppercase tracking-widest text-lg md:text-xl">
          Engineering &amp; Design Showcases
        </h3>
        <p className="text-center text-gray-400 text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
          Original in-house vector artwork, choreographed SVG instruments, and headless cloud commerce architectures custom-crafted by Ibis Labs LLC.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Khepri Scarab Highlight Card */}
          <Link
            href="/portfolio#khepri-scarab"
            className="group border border-cyber-cyan/70 hover:border-cyber-cyan bg-black/50 p-6 rounded hover:shadow-[0_0_28px_rgba(0,255,255,0.28)] active:scale-[0.98] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4 gap-3">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio-svg/khepri-evening-chronicle.svg"
                    alt="Khepri Winged Scarab custom vector graphic"
                    className="w-11 h-11 rounded border border-cyber-cyan/40 bg-black p-1 object-contain"
                  />
                  <h4 className="text-base sm:text-lg text-white group-hover:text-cyber-cyan transition-colors">
                    Khepri Scarab Etch
                  </h4>
                </div>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan/70 text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Interactive SVG
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Custom winged scarab vector illustration by Ibis Labs LLC featuring an 11-tier symmetrical feather glissando, pearl solar &amp; lunar orbs, and interactive Solar Gold protocol sealing.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-end gap-1 text-xs font-display text-cyber-cyan group-hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all">
              <span className="tracking-wider uppercase">Launch Exhibit</span>
              <span>→</span>
            </div>
          </Link>

          {/* Seshat Chronometer Highlight Card */}
          <Link
            href="/portfolio#seshat-chronometer"
            className="group border border-cyber-cyan/70 hover:border-cyber-cyan bg-black/50 p-6 rounded hover:shadow-[0_0_28px_rgba(0,255,255,0.28)] active:scale-[0.98] transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4 gap-3">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portfolio-svg/seshet-icon.svg"
                    alt="Seshat Chronometer rosette emblem"
                    className="w-11 h-11 rounded border border-cyber-cyan/40 bg-black p-2 object-contain"
                  />
                  <h4 className="text-base sm:text-lg text-white group-hover:text-cyber-cyan transition-colors">
                    Seshat Chronometer
                  </h4>
                </div>
                <span className="font-display text-[10px] uppercase tracking-wider border border-cyber-cyan/70 text-cyber-cyan px-2 py-1 rounded shrink-0">
                  Live Clock
                </span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Custom vector Harp Goddess of Wisdom &amp; Measurement by Ibis Labs LLC with 28 CSS-plucked hair-harp strings, sparkling regalia, and a live 59-bud palm-rib timekeeper.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-end gap-1 text-xs font-display text-cyber-cyan group-hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all">
              <span className="tracking-wider uppercase">Launch Chronometer</span>
              <span>→</span>
            </div>
          </Link>
        </div>

        {/* Full Vector Portfolio + Headless Commerce Demo Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/portfolio"
            className="group border border-cyber-cyan/60 hover:border-cyber-cyan bg-cyber-cyan/5 hover:bg-cyber-cyan/10 p-5 rounded flex flex-col justify-between gap-4 hover:shadow-[0_0_24px_rgba(0,255,255,0.22)] transition-all duration-200"
          >
            <div>
              <p className="text-[11px] font-display text-cyber-cyan uppercase tracking-[0.2em] mb-1.5">
                Vector &amp; Motion Vault · 34 Custom SVGs
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Explore the full Ibis Labs custom vector graphics gallery, silicon chip etches, Shen Ring state matrices, and interactive rituals.
              </p>
            </div>
            <span className="text-xs font-display text-cyber-cyan uppercase tracking-widest group-hover:underline">
              Open Full Portfolio →
            </span>
          </Link>

          <Link
            href="/shop"
            className="group border border-gray-700 hover:border-cyber-cyan bg-black/60 hover:bg-cyber-cyan/5 p-5 rounded flex flex-col justify-between gap-4 hover:shadow-[0_0_24px_rgba(0,255,255,0.22)] transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="text-[11px] font-display text-cyber-cyan uppercase tracking-[0.2em]">
                  Headless E-Commerce Sandbox
                </p>
                <span className="text-[10px] font-display border border-gray-600 text-gray-300 px-1.5 py-0.5 rounded uppercase">
                  Architecture Demo
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                Multi-provider headless commerce showcase demonstrating normalized runtime switching across Shopify Storefront, Fourthwall, and Stripe Checkout.
              </p>
            </div>
            <span className="text-xs font-display text-cyber-cyan uppercase tracking-widest group-hover:underline">
              Explore Sandbox →
            </span>
          </Link>
        </div>
      </section>

      {/* --- LEGAL SECTION --- */}
      <section className="w-full max-w-5xl mt-14">
        <div className="flex flex-wrap justify-center gap-3 text-xs font-display">
          <Link href="/privacy" className="text-white hover:text-cyber-cyan border border-gray-600 hover:border-cyber-cyan px-4 py-2 rounded tracking-wider uppercase transition-colors hover:shadow-[0_0_12px_rgba(0,255,255,0.3)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-white hover:text-cyber-cyan border border-gray-600 hover:border-cyber-cyan px-4 py-2 rounded tracking-wider uppercase transition-colors hover:shadow-[0_0_12px_rgba(0,255,255,0.3)]">
            Terms of Service
          </Link>
          <Link href="/security" className="text-white hover:text-cyber-cyan border border-gray-600 hover:border-cyber-cyan px-4 py-2 rounded tracking-wider uppercase transition-colors hover:shadow-[0_0_12px_rgba(0,255,255,0.3)]">
            Security Stance
          </Link>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="w-full max-w-2xl mt-24 scroll-mt-24">
        <h3 className="text-center text-gray-100 mb-3 uppercase tracking-widest text-base md:text-lg">
          Contact &amp; Walkthroughs
        </h3>
        <p className="text-center text-gray-400 text-sm mb-8">
          Direct access to the principal engineer — no sales call centers or outsourced support tiers.
        </p>
        <div className="border border-gray-600 bg-black/50 p-8 rounded grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-white">
          <div className="flex flex-col gap-1">
            <span className="font-display text-cyber-cyan uppercase tracking-widest text-xs mb-1">Principal</span>
            <span className="text-white font-semibold">Peter Blunk</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-display text-cyber-cyan uppercase tracking-widest text-xs mb-1">Email</span>
            <a href="mailto:pete@ibislabs.cloud" className="text-white hover:text-cyber-cyan transition-colors">pete@ibislabs.cloud</a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-display text-cyber-cyan uppercase tracking-widest text-xs mb-1">Phone</span>
            <a href="tel:+12063533981" className="text-white hover:text-cyber-cyan transition-colors">206-353-3981</a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-display text-cyber-cyan uppercase tracking-widest text-xs mb-1">Address</span>
            <span>127 SW 154th St, Suite 307</span>
            <span>Burien, WA 98166</span>
          </div>
        </div>
      </section>

      {/* --- ON THE GRIND CLOCK --- */}
      <div className="mt-16">
        <StewardshipCounter />
      </div>

      <footer className="mt-24 text-center">
        <div className="flex items-center justify-center gap-4 mb-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/KaTouche.svg"
            alt="Ka Touche"
            className="h-40 w-auto mix-blend-screen brightness-[2.5] saturate-100 drop-shadow-[0_0_25px_rgba(0,255,136,0.9)]"
          />
          <div className="flex flex-col items-start gap-1">
            <span className="font-display text-sm text-cyber-cyan tracking-widest uppercase">Digital Service by Ka</span>
            <span className="text-xs text-cyber-cyan/60 tracking-wide">Powered by The Ka Terminal at Ibis Labs LLC</span>
          </div>
        </div>
        <div className="text-gray-400 text-xs">
          &copy; {new Date().getFullYear()} Ibis Labs LLC. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}

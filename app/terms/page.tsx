import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Ibis Labs LLC",
  description:
    "Terms of Service for Ibis Labs LLC products including HOA-hub.cloud, Kingfisher, Trainer Notebook Pro, and Thoth's Notebook.",
  alternates: {
    canonical: "https://www.ibislabs.cloud/terms",
  },
};

export default function TermsOfService() {
  return (
    <main className="min-h-screen flex flex-col items-center p-6 md:p-24 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="w-full max-w-3xl">
        <Link
          href="/"
          className="text-cyber-cyan text-xs tracking-widest uppercase hover:drop-shadow-[0_0_6px_rgba(0,255,255,0.9)] transition-all mb-12 inline-block"
        >
          ← Ibis Labs
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-white mb-2">
          Terms of Service
        </h1>
        <p className="text-cyber-cyan text-xs tracking-widest uppercase mb-1">
          Effective Date: December 2026 · Version 2026.12
        </p>
        <p className="text-gray-500 text-[11px] font-mono tracking-wider mb-16">
          Canonical URL:{" "}
          <a
            href="https://www.ibislabs.cloud/terms"
            className="text-gray-400 hover:text-cyber-cyan transition-colors"
          >
            https://www.ibislabs.cloud/terms
          </a>
        </p>

        <section id="acceptance" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Acceptance of Terms
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            By creating an account, checking the sign-up acceptance box, or accessing or using any Ibis Labs product, you agree to be bound by these terms and acknowledge our Privacy Policy (
            <Link href="/privacy" className="text-cyber-cyan hover:underline">
              https://www.ibislabs.cloud/privacy
            </Link>
            ). If you do not agree with any part of these terms, please do not use our services.
          </p>
        </section>

        <section id="services" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Description of Services
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Ibis Labs LLC offers four distinct platforms: HOA-hub.cloud, a governance, compliance, and management tool for community associations; Kingfisher, a lean accounting, reconciliation, and budget-publishing platform for associations and small organizations; Trainer Notebook Pro, a fitness and progress tracking platform; and Thoth&apos;s Notebook, a unique open-source productivity suite. Services are provided on an &ldquo;as-is&rdquo; basis, and Ibis Labs reserves the right to modify or discontinue features as the products evolve. As an exceptionally nimble, user-focused development firm, if there are features that would be useful to you please let us know! We will do our best to accommodate your unique requests.
          </p>
        </section>

        <section id="accounts" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            User Accounts
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            You are responsible for maintaining the confidentiality of your account credentials. You must provide accurate, current information during registration (including your true identity and ownership or professional capacity when requesting association access). Please notify us immediately at{" "}
            <a href="mailto:pete@ibislabs.cloud" className="text-cyber-cyan hover:underline">
              pete@ibislabs.cloud
            </a>{" "}
            if you suspect any unauthorized access. Use of our services is restricted to individuals aged 13 and older (and 18 or older where executing binding association consents, powers of attorney, or electronic signatures).
          </p>
        </section>

        <section id="acceptable-use" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Acceptable Use &amp; Temporary Professional / Prospective Buyer Confidentiality
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            You agree not to use Ibis Labs services for illegal activities, harassment, impersonation, unauthorized solicitation, or to upload malware. Any attempt to reverse-engineer, exploit, scrape data, or circumvent security measures is strictly prohibited. We reserve the right to suspend or terminate accounts that violate these standards of conduct.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            If you access HOA-hub.cloud or Kingfisher under a Temporary Professional or Prospective Buyer account (including as a real estate agent, broker, prospective buyer, escrow/title officer, lender, CPA, bookkeeper, attorney, or reserve analyst), you further agree that:
          </p>
          <ol className="flex flex-col gap-3 text-sm text-gray-300 pl-1">
            <li className="flex gap-3">
              <span className="text-cyber-cyan font-mono shrink-0">1.</span>
              <span>
                All viewed or downloaded association records&mdash;including Governing Documents, Budgets, Financial Statements, Balance Sheets, and Unit Resale Certificates&mdash;may be used solely for bona fide real-estate transaction, escrow, lending, accounting, legal, or buyer due-diligence evaluation involving that specific association or unit;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyber-cyan font-mono shrink-0">2.</span>
              <span>
                You may not scrape, republish, publicly post, sell, or commercially redistribute association records to unauthorized third parties; and
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyber-cyan font-mono shrink-0">3.</span>
              <span>
                Your read-only access is time-boxed and may be revoked at any time by the association&apos;s authorized administrators.
              </span>
            </li>
          </ol>
        </section>

        <section id="electronic-signatures" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Electronic Signatures &amp; Electronic Notice Consents
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            When you execute an electronic signature, Power of Attorney acknowledgment, or affirmative Electronic Notification Consent within HOA-hub.cloud or Kingfisher, you agree under the U.S. ESIGN Act (15 U.S.C. § 7001 et seq.), the Uniform Electronic Transactions Act (UETA), and applicable state statutes that your electronic signature carries the same legal validity and enforceability as a handwritten ink signature.
          </p>
        </section>

        <section id="intellectual-property" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Intellectual Property and Data Sovereignty
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            The software, design, branding, and code provided by Ibis Labs are the exclusive property of Ibis Labs LLC. Your data, however, belongs entirely to you (or, for HOA-hub.cloud and Kingfisher workspaces, to your respective community association or organization). Ibis Labs LLC does not possess or mine your application data; this information is managed and stored within the Google Cloud environment and Firebase databases, paired with stateless web and edge delivery via Vercel that stores zero persistent user files on Ibis Labs equipment. By using our services, you grant Ibis Labs a limited license to facilitate the storage, transmission, and processing of this data solely to provide the service. Because our products store data directly within Google/Firebase infrastructure&mdash;without persistent Ibis Labs servers or devices&mdash;your data remains under your exclusive control.
          </p>
        </section>

        <section id="regulatory" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Regulatory Compliance Disclaimer
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            HOA-hub.cloud and Kingfisher are designed to assist HOA boards, treasurers, and community leaders in managing their operations, financial records, and facilitating transparency. However, Ibis Labs is not a law firm or CPA firm and makes no guarantees that our products alone will ensure your compliance with complex Washington State HOA regulations (such as WUCIOA / RCW 64.90) or any other applicable state, federal, or local common-interest community, tax, or accounting regulations. It is the sole responsibility of the HOA board to ensure their actions, deadlines, notices, ballots, budgets, and records align with applicable law. As with any legal or accounting matter, community associations should consult their own qualified legal counsel and accounting professionals to ensure their management practices conform to the legal framework regulating community associations.
          </p>
        </section>

        <section id="disclaimers" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Disclaimers
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Services are provided &ldquo;as-is&rdquo; without warranties of any kind. HOA-hub.cloud and Kingfisher include actively evolving features (including beta capabilities); while we strive to create a predictable, dependable user experience, features, look, and layout may change. We make no guarantees regarding uninterrupted uptime or data preservation beyond commercially reasonable efforts. Refunds are handled on a case-by-case basis at the sole discretion of Ibis Labs LLC.
          </p>
        </section>

        <section id="liability" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Limitation of Liability
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            To the maximum extent permitted by Washington law, Ibis Labs LLC&apos;s total liability for any claim arising out of these terms is limited to the greater of the fees you paid in the 12 months prior to the claim, or $50. Ibis Labs shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the platform.
          </p>
        </section>

        <section id="governing-law" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Governing Law
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            These terms are governed by the laws of Washington State. Any disputes arising from these services shall be resolved exclusively in the courts located in King County, Washington.
          </p>
        </section>

        <section id="changes" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Changes to These Terms
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Ibis Labs LLC may update these terms occasionally. Material changes will be communicated via email or site/in-app notice with an updated version identifier. Continued use of the platform after the effective date of the changes constitutes your acceptance of the new terms.
          </p>
        </section>

        <section id="contact" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Contact
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            <a href="mailto:pete@ibislabs.cloud" className="text-cyber-cyan hover:underline">
              pete@ibislabs.cloud
            </a>
            {" · "}127 SW 154th St, Suite 307, Burien, WA 98166
          </p>
        </section>

        <div className="mt-16 pt-8 border-t border-gray-800 flex items-center justify-between text-xs">
          <Link
            href="/"
            className="text-gray-500 hover:text-cyber-cyan tracking-widest uppercase transition-colors"
          >
            ← Back to Ibis Labs
          </Link>
          <div className="flex gap-4 text-gray-500">
            <Link
              href="/privacy"
              className="hover:text-cyber-cyan tracking-widest uppercase transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/security"
              className="hover:text-cyber-cyan tracking-widest uppercase transition-colors"
            >
              Security
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Ibis Labs LLC",
  description:
    "Privacy Policy for Ibis Labs LLC products including HOA-hub.cloud, Kingfisher, Trainer Notebook Pro, and Thoth's Notebook.",
  alternates: {
    canonical: "https://www.ibislabs.cloud/privacy",
  },
};

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>
        <p className="text-cyber-cyan text-xs tracking-widest uppercase mb-1">
          Effective Date: December 2026 · Version 2026.12
        </p>
        <p className="text-gray-500 text-[11px] font-mono tracking-wider mb-16">
          Canonical URL:{" "}
          <a
            href="https://www.ibislabs.cloud/privacy"
            className="text-gray-400 hover:text-cyber-cyan transition-colors"
          >
            https://www.ibislabs.cloud/privacy
          </a>
        </p>

        <section id="introduction" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Introduction
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Ibis Labs LLC is a boutique software company committed to the idea that the digital tools we provide should serve and protect you, the customer, and your data. This Privacy Policy applies to ibislabs.cloud and all products offered by Ibis Labs LLC, including HOA-hub.cloud, Kingfisher, Trainer Notebook Pro, and Thoth&apos;s Notebook. By using our services, you entrust us with your business and personal data, and we take that responsibility seriously.
          </p>
        </section>

        <section id="information-collected" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Information We Collect
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Ibis Labs LLC collects only the information necessary to provide and support our services. When you correspond with us, we collect the contact details you provide, such as your name and email address. When you create accounts for our products, the following standards apply:
          </p>
          <ul className="flex flex-col gap-4 text-sm text-gray-300">
            <li className="flex gap-3">
              <span className="text-cyber-cyan mt-0.5 shrink-0">▹</span>
              <span>
                <span className="text-white font-semibold">Account Information:</span> Your email address is stored securely within Google Cloud/Firebase and is not accessed by Ibis Labs LLC for any purpose other than account management and user-initiated support. Passwords are never stored in plaintext and are handled exclusively through industry-standard secure hashing.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyber-cyan mt-0.5 shrink-0">▹</span>
              <span>
                <span className="text-white font-semibold">Product-Specific Data:</span> Ibis Labs LLC does not access, mine, or monetize your application data. HOA community records, accounting ledgers and budgets (in Kingfisher), financial summaries, workout logs, session data, and personal notes are stored securely within your designated Google Cloud infrastructure, where they remain under your exclusive control.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyber-cyan mt-0.5 shrink-0">▹</span>
              <span>
                <span className="text-white font-semibold">Electronic Signature &amp; Statutory Consent Attribution (HOA-hub.cloud &amp; Kingfisher):</span> When you affirmatively execute a legally binding electronic signature (such as an HH-SIG / KF-SIG cryptographic document seal, Power of Attorney acknowledgment, or statutory Electronic Notification Consent), the platform records your authenticated account identifier, UTC timestamp, SHA-256 document hash, IP address, and browser User-Agent string strictly as part of the association&apos;s or organization&apos;s immutable compliance and audit certificate under the U.S. ESIGN Act, UETA, and applicable state HOA statutes.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-cyber-cyan mt-0.5 shrink-0">▹</span>
              <span>
                <span className="text-white font-semibold">Usage Data:</span> We utilize standard platform logs provided by Google Cloud, Firebase, and Vercel solely to monitor system health and feature performance. We do not create advertising profiles, track user behavior across the web, or sell personal information to third parties.
              </span>
            </li>
          </ul>
        </section>

        <section id="zero-knowledge" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Zero-Knowledge Architecture
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            For Trainer Notebook Pro and Thoth&apos;s Notebook, we utilize a zero-knowledge architecture. This means your sensitive content is encrypted on your device before it is ever sent to the database hosted in the Google Cloud. Ibis Labs LLC never possesses the data and does not hold the keys to decrypt the data, and cannot access readable versions of your workout content, personal notes, or private messages. Your privacy is protected by the strength of your own encryption keys.
          </p>
        </section>

        <section id="entity-workspaces" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Entity-Owned Governance &amp; Financial Workspaces (HOA-hub.cloud &amp; Kingfisher)
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            For HOA-hub.cloud and Kingfisher, community governance documents, accounting ledgers, budgets, meeting records, and official communications belong to the community association or organization as an ongoing legal entity and must remain accessible to authorized succeeding Boards, treasurers, and statutory records inspections. Accordingly, HOA-hub.cloud and Kingfisher utilize strict multi-tenant access controls, TLS encryption in transit, and Google Cloud AES-256 encryption at rest rather than single-user zero-knowledge keys. Temporary Professional and Prospective Buyer accounts (such as real estate agents, escrow officers, CPAs, and home shoppers) are restricted to time-boxed, read-only disclosure views and are strictly segregated from private homeowner directories, personal unit dossiers, voting, and community messaging.
          </p>
        </section>

        <section id="how-we-use" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            How We Use Your Information
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your data is used solely to deliver the services you signed up for. This includes managing your account, enforcing tenant and role permissions, providing technical support, and ensuring the platform remains performant. We do not use your information for targeted advertising, and it is never shared with third parties for marketing purposes.
          </p>
        </section>

        <section id="third-parties" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Third-Party Services
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Ibis Labs relies on Google Cloud and Firebase for core infrastructure, data storage, and authentication, paired with Vercel Inc. for stateless web application delivery and edge functions (such as stateless e-signature timestamping and document-bundle streaming that never persistently store user files). These platforms are industry standards that provide secure, managed environments.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            To ensure application stability and rapidly identify software bugs, we also utilize Sentry (Functional Software, Inc.) to collect anonymous diagnostic and error telemetry data.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed">
            While these third parties process data on our behalf, they are bound by strict contractual obligations and their own privacy policies (policies.google.com/privacy, vercel.com/legal/privacy-policy, sentry.io/privacy). Ibis Labs does not use any other third-party tracking networks or advertising analytics.
          </p>
        </section>

        <section id="data-retention" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Data Retention
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            For individual personal accounts, your data is only maintained as long as your account is active, plus a 90-day grace period to allow for account restoration or in accordance with applicable state laws. You may request the deletion of your account and associated data at any time by contacting us directly.
          </p>
          <p className="text-gray-300 text-sm leading-relaxed">
            For HOA-hub.cloud and Kingfisher organizational workspaces, community association governance records, financial packets, budgets, meeting minutes, electronic notice consents, and cryptographic e-signature audit ledgers are retained in secure archive storage for a minimum of five (5) to seven (7) years to support statutory HOA record-retention requirements (such as RCW 64.90.495 and applicable tax/audit laws). For HOA-hub and Kingfisher, permanent deletion requests for association-owned records must come from an authorized HOA representative or workspace owner, and we reserve the right to require signed confirmation for all HOA-hub data deletion requests.
          </p>
        </section>

        <section id="your-rights" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Your Rights
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            As a user, you have the right to access, correct, or delete your personal information. Under the California Consumer Privacy Act (CCPA) and consistent with the spirit of the Washington My Health My Data Act, we strive to provide full transparency regarding how your data is handled. Submit access or deletion requests to{" "}
            <a href="mailto:pete@ibislabs.cloud" className="text-cyber-cyan hover:underline">
              pete@ibislabs.cloud
            </a>
            , and we will respond within 5 business days.
          </p>
        </section>

        <section id="security" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Security
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Ibis Labs LLC principal Peter Blunk personally oversees and takes final responsibility for all security protocols for Ibis Labs LLC. Our approach to security is architectural, focusing on robust data isolation and leveraging the proven infrastructure of Google Cloud. We are committed to maintaining a secure environment and will notify you promptly if any unauthorized access to your account data is discovered. Please see our{" "}
            <Link href="/security" className="text-cyber-cyan hover:underline">
              Security Stance (https://www.ibislabs.cloud/security)
            </Link>{" "}
            for details.
          </p>
        </section>

        <section id="childrens-privacy" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Children&apos;s Privacy
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Ibis Labs services are not directed at children under the age of 13. We do not knowingly collect personal information from minors. If you believe a child has provided data through our platform, please contact us immediately so that it can be removed.
          </p>
        </section>

        <section id="changes" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Changes to This Policy
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            As Ibis Labs grows, this policy may be updated. Material changes will be communicated via email or through a notice on the website or application with an updated version identifier. Continued use of our services after such changes constitutes your acknowledgment and acceptance of the updated policy.
          </p>
        </section>

        <section id="contact" className="mb-10">
          <h2 className="text-cyber-cyan uppercase tracking-widest text-sm border-b border-gray-800 pb-2 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            <a href="mailto:pete@ibislabs.cloud" className="text-cyber-cyan hover:underline">
              pete@ibislabs.cloud
            </a>
            {" · "}
            <a href="tel:+12063533981" className="text-cyber-cyan hover:underline">
              206-353-3981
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
              href="/terms"
              className="hover:text-cyber-cyan tracking-widest uppercase transition-colors"
            >
              Terms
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

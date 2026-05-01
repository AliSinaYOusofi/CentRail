import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — CentRail",
  description: "Privacy policy for the CentRail app.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Back link */}
      <div className="mx-auto max-w-3xl px-5 pt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-700 transition-colors"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3L5 8l5 5" />
          </svg>
          Back to CentRail
        </Link>
      </div>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-5 py-12 pb-24 text-slate-700">
        <h1 className="mb-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mb-8 text-sm text-slate-400">Effective as of 2026-04-30</p>

        <p className="mb-6 leading-relaxed">
          This privacy policy applies to the CentRail app (hereby referred to as "Application") for mobile devices, created by Habibullah Yousofi (hereby referred to as "Service Provider") as a free service.
        </p>

        <Section title="What We Collect">
          <p>The Application collects only the information you actively provide:</p>
          <ul>
            <li><strong>Contact information</strong> — name, phone number, and email address (used to create and manage your account)</li>
            <li><strong>Financial entries</strong> — expenses, budgets, recurring payments, and transaction records that you enter manually</li>
          </ul>
          <p>We do <strong>not</strong> collect your location, device identifiers, browsing behaviour, or any other passive data.</p>
        </Section>

        <Section title="How We Use Your Data">
          <p>Your data is used exclusively to provide the Application's core functionality:</p>
          <ul>
            <li>Storing and syncing your financial entries across your devices when you choose to sync</li>
            <li>Associating your data with your account so you can recover it if needed</li>
          </ul>
          <p>We do <strong>not</strong> use your data for advertising, analytics, profiling, or any purpose beyond operating the Application.</p>
        </Section>

        <Section title="No Tracking. No Ads.">
          <p>CentRail does not track you. There are no advertising SDKs, no behavioural analytics, and no third-party data brokers involved. Your financial data is yours — we have no interest in monetising it.</p>
        </Section>

        <Section title="Third-Party Sharing">
          <p>We do <strong>not</strong> sell, rent, or share your personal information with third parties for their own purposes.</p>
          <p>The Application uses Expo as a development platform. Expo may process minimal technical data (such as crash reports) under its own privacy policy: <a href="https://expo.io/privacy" target="_blank" rel="noopener noreferrer">expo.io/privacy</a>.</p>
          <p>We may disclose information only if required by law (e.g. a valid legal order), and solely to the extent required.</p>
        </Section>

        <Section title="Data Storage & Security">
          <p>Your data is stored on your device first. If you create an account and choose to sync, your data is stored securely on our servers and tied to your account. We apply appropriate technical and organisational safeguards to protect it.</p>
          <p>You can request deletion of all your account data at any time by contacting us at <a href="mailto:hello@centrail.app">hello@centrail.app</a>. We will action your request promptly.</p>
        </Section>

        <Section title="Data Retention">
          <p>We retain your data for as long as your account is active. If you delete your account, all associated data is permanently removed from our servers.</p>
        </Section>

        <Section title="Children">
          <p>The Application is not directed at children under 13. We do not knowingly collect information from anyone under 13. If you believe a child has provided us with personal data, please contact us and we will delete it immediately.</p>
        </Section>

        <Section title="Changes to This Policy">
          <p>We may update this policy from time to time. Any changes will be posted on this page with an updated effective date. Continued use of the Application after changes constitutes acceptance of the updated policy.</p>
        </Section>

        <Section title="Contact Us">
          <p>Questions about this privacy policy? Reach us at{" "}
            <a href="mailto:hello@centrail.app">hello@centrail.app</a>.
          </p>
        </Section>
      </article>

      <style>{`
        article p        { margin-bottom: 1rem; line-height: 1.75; }
        article ul       { margin: 0.75rem 0 1rem 1.5rem; list-style: disc; }
        article li       { margin-bottom: 0.4rem; line-height: 1.7; }
        article strong   { color: #0f172a; }
        article a        { color: #2563eb; text-decoration: underline; text-underline-offset: 3px; }
        article a:hover  { color: #1d4ed8; }
      `}</style>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-bold text-slate-900">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

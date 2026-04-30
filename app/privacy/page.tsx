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
        <h1 className="mb-8 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Privacy Policy
        </h1>

        <p className="mb-6 leading-relaxed">
          This privacy policy applies to the Centrail app (hereby referred to as "Application") for mobile devices that was created by Habibullah Yousofi (hereby referred to as "Service Provider") as a Free service. This service is intended for use "AS IS".
        </p>

        <Section title="Information Collection and Use">
          <p>The Application collects information when you download and use it. This information may include:</p>
          <ul>
            <li>Your device's Internet Protocol address (e.g. IP address)</li>
            <li>The pages of the Application that you visit, the time and date of your visit, the time spent on those pages</li>
            <li>The time spent on the Application</li>
            <li>The operating system you use on your mobile device</li>
          </ul>
          <p>The Application does not gather precise information about the location of your mobile device.</p>
          <p>The Application does not use Artificial Intelligence (AI) technologies to process your data or provide features.</p>
          <p>The Service Provider may use the information you provided to contact you from time to time to provide you with important information, required notices and marketing promotions.</p>
          <p>For a better experience, while using the Application, the Service Provider may require you to provide us with certain personally identifiable information, including but not limited to Email. The information that the Service Provider request will be retained by them and used as described in this privacy policy.</p>
        </Section>

        <Section title="Third Party Access">
          <p>Only aggregated, anonymized data is periodically transmitted to external services to aid the Service Provider in improving the Application and their service. The Service Provider may share your information with third parties in the ways that are described in this privacy statement.</p>
          <p>Please note that the Application utilizes third-party services that have their own Privacy Policy about handling data. Below are the links to the Privacy Policy of the third-party service providers used by the Application:</p>
          <ul>
            <li>
              <a href="https://expo.io/privacy" target="_blank" rel="noopener noreferrer">Expo</a>
            </li>
          </ul>
          <p>The Service Provider may disclose User Provided and Automatically Collected Information:</p>
          <ul>
            <li>as required by law, such as to comply with a subpoena, or similar legal process;</li>
            <li>when they believe in good faith that disclosure is necessary to protect their rights, protect your safety or the safety of others, investigate fraud, or respond to a government request;</li>
            <li>with their trusted services providers who work on their behalf, do not have an independent use of the information we disclose to them, and have agreed to adhere to the rules set forth in this privacy statement.</li>
          </ul>
        </Section>

        <Section title="Opt-Out Rights">
          <p>You can stop all collection of information by the Application easily by uninstalling it. You may use the standard uninstall processes as may be available as part of your mobile device or via the mobile application marketplace or network.</p>
        </Section>

        <Section title="Data Retention Policy">
          <p>The Service Provider will retain User Provided data for as long as you use the Application and for a reasonable time thereafter. If you'd like them to delete User Provided Data that you have provided via the Application, please contact them at{" "}
            <a href="mailto:senayousofiali@gmail.com">senayousofiali@gmail.com</a>{" "}
            and they will respond in a reasonable time.
          </p>
        </Section>

        <Section title="Children">
          <p>The Service Provider does not use the Application to knowingly solicit data from or market to children under the age of 13.</p>
          <p>The Application does not address anyone under the age of 13. The Service Provider does not knowingly collect personally identifiable information from children under 13 years of age. In the case the Service Provider discover that a child under 13 has provided personal information, the Service Provider will immediately delete this from their servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact the Service Provider (<a href="mailto:senayousofiali@gmail.com">senayousofiali@gmail.com</a>) so that they will be able to take the necessary actions.</p>
        </Section>

        <Section title="Security">
          <p>The Service Provider is concerned about safeguarding the confidentiality of your information. The Service Provider provides physical, electronic, and procedural safeguards to protect information the Service Provider processes and maintains.</p>
        </Section>

        <Section title="Changes">
          <p>This Privacy Policy may be updated from time to time for any reason. The Service Provider will notify you of any changes to the Privacy Policy by updating this page with the new Privacy Policy. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.</p>
          <p>This privacy policy is effective as of 2026-04-30.</p>
        </Section>

        <Section title="Your Consent">
          <p>By using the Application, you are consenting to the processing of your information as set forth in this Privacy Policy now and as amended by us.</p>
        </Section>

        <Section title="Contact Us">
          <p>If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the Service Provider via email at{" "}
            <a href="mailto:senayousofiali@gmail.com">senayousofiali@gmail.com</a>.
          </p>
        </Section>

      </article>

      <style>{`
        article p   { margin-bottom: 1rem; line-height: 1.75; }
        article ul  { margin: 0.75rem 0 1rem 1.5rem; list-style: disc; }
        article li  { margin-bottom: 0.4rem; line-height: 1.7; }
        article a   { color: #2563eb; text-decoration: underline; text-underline-offset: 3px; }
        article a:hover { color: #1d4ed8; }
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

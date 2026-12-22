import type { Metadata } from "next";
import Link from "next/link";
import { Policy } from "../components/Policy";
import { eula } from "../components/AppStoreButtons";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "CentRail terms for the free app, the Pro lifetime purchase, restoration, and optional services.",
};

export default function TermsPage() {
  return (
    <Policy title="Terms of Use">
      <p>These terms cover your use of CentRail and its services, provided by Habibullah Yousofi. The iPhone app is licensed under <a href={eula}>Apple’s Standard End User License Agreement (EULA)</a>. The <Link href="/privacy">Privacy Policy</Link> explains how we handle data.</p>

      <section>
        <h2>Free use</h2>
        <p>You can download CentRail for free and use it without creating an account. From version 1.0.8, Free includes unlimited expenses and transactions, monthly budgets, up to five custom categories, three contacts and three recurring payments per profile.</p>
        <p>If you already have more records, you can keep, edit and delete them and continue recording transactions with existing contacts. To add more items in a limited category, bring your count below the free limit or unlock Pro.</p>
      </section>

      <section>
        <h2>CentRail Pro lifetime purchase</h2>
        <p>CentRail Pro is an optional, non-consumable in-app purchase through Apple. Review the price in your local currency before confirming. Apple charges your Apple Account once. There is no automatic renewal or recurring subscription fee.</p>
        <p>Pro removes the limits on contacts, custom categories and recurring payments. It includes spending analytics, monthly comparisons, contact currency conversion, Excel reports and dashboard customization. Home Screen widgets and Apple Pay expense logging require iOS 17 or later. Logging also requires a compatible Wallet setup and a Shortcuts automation.</p>
        <p>Lifetime access has no scheduled expiry. Pro access depends on a valid purchase. A refund or revocation can end paid access. You can still access existing records under the free limits described above.</p>
      </section>

      <section>
        <h2>Restoring purchases and requesting refunds</h2>
        <p>Use the same Apple Account and CentRail profile and choose <strong>Settings → CentRail Pro → Restore Purchases</strong>. Apple and RevenueCat verify purchase status. Restoring Pro does not restore financial records. For purchase questions use Purchase Support in Settings when available. You can <a href="https://reportaproblem.apple.com/">request a refund from Apple</a>. Apple handles refund decisions subject to applicable law.</p>
      </section>

      <section>
        <h2>Accounts and backup</h2>
        <p>Guest records are local. Cloud uploads require a signed-in profile with its own lifetime App Store purchase. Existing cloud backups can be recovered without Pro. Check that sync has finished before switching devices. Keep copies of important records and secure your device and account.</p>
        <p>Deleting your CentRail account permanently removes its associated cloud records and does not request a refund from Apple. Read the <Link href="/privacy#delete">account deletion instructions</Link>, including the separate step for Sign in with Apple.</p>
      </section>

      <section>
        <h2>Your records and reminders</h2>
        <p>CentRail helps you keep personal records. It does not make payments, cancel subscriptions or provide financial advice. Check amounts, imported transactions, exchange rates and due dates before relying on them. Reminders depend on notification permissions, device settings and opening the app periodically. You remain responsible for paying bills on time.</p>
        <p>Only enter or share information you have permission to use. You control the recipients of any reports you export.</p>
      </section>

      <section>
        <h2>App access and ownership</h2>
        <p>CentRail and its branding remain the property of their respective owners. Use the app in accordance with the EULA and applicable law. Some features require an internet connection, compatible software and third-party services. Your carrier may charge for data. Features can change with updates and online services may experience interruptions. Nothing in these terms limits rights you have under applicable consumer law.</p>
      </section>
    </Policy>
  );
}

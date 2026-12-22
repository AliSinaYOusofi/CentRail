import type { Metadata } from "next";
import { Policy } from "../components/Policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CentRail handles local records, optional cloud sync, lifetime purchases and account deletion.",
};

export default function PrivacyPage() {
  return (
    <Policy title="Privacy Policy">
      <p>CentRail is a personal finance app for iPhone from Habibullah Yousofi. You can keep financial records locally as a guest, or create an account. CentRail is free to download and offers an optional, one-time Pro purchase starting in version 1.0.8.</p>

      <section>
        <h2>Records on your device</h2>
        <p>CentRail saves budgets, categories, expenses, recurring payments, currencies, dates, notes and contact balances locally. It uses them to calculate totals, display your history and show upcoming bills. You don’t need to provide bank credentials.</p>
        <p>Guest financial records stay on your device unless you share or transfer them. Signing out of a profile keeps its local data on the device. Removing the app can erase records you haven’t backed up.</p>
      </section>

      <section>
        <h2>Accounts and optional cloud backup</h2>
        <p>We use <a href="https://supabase.com/privacy">Supabase</a> for account access, password recovery and cloud storage. Depending on your sign-in method, this can involve your account ID, email, authentication information and the name you choose to share with Sign in with Apple.</p>
        <p>When you sync, records associated with your signed-in profile, including contact details and notes you’ve saved, can be sent to Supabase to back them up and restore them across devices. Starting in 1.0.8, new uploads require a signed-in profile with its own lifetime purchase. Existing backups can still be recovered without Pro.</p>
      </section>

      <section>
        <h2>Purchases and RevenueCat</h2>
        <p>Apple processes App Store payments. CentRail does not receive your full payment card details. We use <a href="https://www.revenuecat.com/privacy/">RevenueCat</a> to show the lifetime offer, verify purchases, check Pro access, restore purchases and handle refunds or purchase support.</p>
        <p>RevenueCat processes an anonymous app user ID for guests or your account ID when signed in, along with purchase history, transaction identifiers, receipt information and technical details such as app and operating system versions. These checks can run when you open the app, even if you have not purchased Pro. We check purchase eligibility before cloud uploads. Your personal expense ledger is not part of purchase verification.</p>
      </section>

      <section>
        <h2>Features you choose to use</h2>
        <p><strong>Contacts.</strong> With permission, you can import selected contacts to track balances. A contact record can include a name, phone number, email, device contact identifier and notes. You can also enter a contact manually.</p>
        <p><strong>Notifications and widgets.</strong> With your permission, CentRail schedules bill reminders locally. Notifications can show payment details on your Lock Screen. Adding a budget widget can display amounts from your active profile on the Home Screen.</p>
        <p><strong>Apple Pay logging.</strong> If you set up a Wallet automation in Shortcuts, it can pass details such as the amount, currency and merchant to CentRail. The app uses these details to record an expense or queue it for review. Saved expenses follow the same backup rules as manual entries.</p>
        <p><strong>Exchange rates and reports.</strong> Live rates use a currency data request to <a href="https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net">jsDelivr</a>, which receives the requested currency and network information such as your IP address. You can enter a rate manually. When you export an Excel file, the apps or people you share it with control their copies.</p>
        <p>You can change contact and notification permissions in iPhone Settings, remove widgets from your Home Screen and disable Wallet automations in Shortcuts.</p>
      </section>

      <section>
        <h2>Service providers and data use</h2>
        <p>We use information to run CentRail, support users and maintain access to purchases. We don’t sell personal data or use financial entries for advertising. Service providers may process operational information, such as IP addresses, app versions and request logs, when serving the website, app updates or online features. CentRail uses <a href="https://expo.dev/privacy">Expo</a> for app infrastructure.</p>
        <p>If you email support, we use your address and message to respond. We may disclose information as required by law. Apple handles Apple Account and App Store information under its <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.</p>
      </section>

      <section id="delete">
        <h2>Retention and account deletion</h2>
        <p>You can edit or delete individual records in the app. We keep account information and cloud records while your account is active. To permanently delete a signed-in account and its associated cloud records, open <strong>CentRail → Settings → Delete Account</strong> and confirm. Save any records you need first. This action cannot be undone.</p>
        <p><strong>If you used Sign in with Apple,</strong> the Apple connection is a separate manual step. After deleting your CentRail account, open <strong>iPhone Settings → your name → Sign in with Apple</strong>, choose CentRail, tap Delete and confirm. See <a href="https://support.apple.com/en-us/102571">Apple’s instructions</a>. Removing the Apple connection alone does not delete your CentRail data.</p>
        <p>Deleting the account does not remove copies you exported or data stored separately on other devices. Apple and RevenueCat may retain transaction records for purchase verification, refunds and legal obligations. For help accessing, correcting or deleting your information, contact us below.</p>
      </section>

      <section>
        <h2>Children</h2>
        <p>CentRail is not directed to children under 13. We do not knowingly collect their personal information. Please contact us if you believe a child has provided us with personal data so we can remove it.</p>
      </section>
    </Policy>
  );
}

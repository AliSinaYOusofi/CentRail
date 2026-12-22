import Link from "next/link";
import { support } from "./AppStoreButtons";

const questions = [
  ["Do I need an account or a bank connection?", "No. Choose Continue without account to use Guest mode. You can record expenses offline and keep them on your iPhone. Guest records stay local, so removing the app can erase them."],
  ["How is my remaining budget calculated?", "Set a budget for the month on the Home screen. CentRail counts expenses, money sent to contacts and active recurring payments as they come due in that currency. Future bills are shown separately. Tap your budget to change it at any time."],
  ["When will I get a bill reminder?", "Allow notifications and keep the payment active. CentRail schedules the next reminder for 9 AM local time on the due date. Open the app periodically to keep reminders current. Pausing a payment in CentRail only changes your tracking. You’ll still need to contact the provider to cancel a service."],
  ["What happens to my records if I’m over a free limit?", "You can still see and edit your existing records and keep adding transactions for existing contacts. The limits apply when adding or importing contacts, creating custom categories or adding recurring payments. Paused and disabled payments still count toward the limit."],
  ["Can I use Apple Pay to log expenses?", "With Pro on iOS 17 or later, open Settings → Apple Pay Logging and follow the Shortcuts setup guide. Your Wallet automation passes payment details to CentRail. If the amount or currency is unclear, you can review the import before saving it."],
  ["Does Pro renew? How do I restore it?", "Pro is a single lifetime purchase through Apple. It never renews. On a new iPhone, use the same Apple Account and CentRail profile, then open Settings → CentRail Pro → Restore Purchases. Restoring the purchase and recovering your financial records are separate steps."],
  ["How do backups work?", "Cloud uploads require a signed-in profile with its own lifetime purchase. Use Settings → Sync with Cloud before changing phones. Signing out keeps local records on the device. You can recover an existing backup with the same account even without Pro."],
] as const;

export function FaqSection() {
  return (
    <section className="faq wrap section-space" id="faq" aria-labelledby="faq-heading">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-heading">Common<br /><em>questions.</em></h2>
        <a className="inline-link" href={`mailto:${support}`}>Contact support</a>
      </div>
      <div className="questions">
        {questions.map(([q, a]) => <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>)}
        <details>
          <summary>How do I delete my account?</summary>
          <p>In CentRail, open Settings → Delete Account and confirm. If you used Sign in with Apple, you can also remove the connection in your Apple Account settings. See the <Link href="/privacy#delete">account deletion instructions</Link>.</p>
        </details>
      </div>
    </section>
  );
}

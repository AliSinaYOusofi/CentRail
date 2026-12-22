import { Icon } from "./Icons";
import { Arrow, store } from "./AppStoreButtons";
import { ProOffer } from "./ProOffer";

const free = [
  "Unlimited expenses and transactions",
  "Monthly budgets and due-date reminders",
  "Multiple currencies and offline guest access",
  "5 custom categories",
  "3 contacts and 3 recurring payments",
  "Recovery of previous cloud backups",
];

const pro = [
  "Unlimited categories, contacts and recurring payments",
  "Spending trends and monthly comparisons",
  "Currency conversion for contact balances",
  "Excel reports and dashboard customization",
  "Apple Pay logging via Shortcuts and Home Screen widgets on iOS 17+",
  "Cloud backup and sync for the purchasing profile when signed in",
];

function Includes({ items }: { items: string[] }) {
  return <ul>{items.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>;
}

export function Pricing() {
  return (
    <section className="pricing section-space" id="pricing" aria-labelledby="plans-heading">
      <div className="wrap" id="compare">
        <p className="eyebrow">Pricing</p>
        <h2 id="plans-heading">Start free. <em>Pay once.</em></h2>
        <p className="lead">Unlock CentRail Pro for life with one in-app purchase. No subscription.</p>
        <div className="plans">
          <article>
            <h3>Free</h3>
            <p>Start as a guest, without signing up.</p>
            <Includes items={free} />
            <a className="plan-action" href={store}>Download for iPhone <Arrow /></a>
          </article>
          <article className="pro">
            <h3>CentRail Pro <small>Lifetime</small></h3>
            <p>Everything in Free, plus these upgrades.</p>
            <Includes items={pro} />
            <ProOffer />
          </article>
        </div>
        <p className="price-note">Pro starts with version 1.0.8. The app shows your local App Store price before you buy.</p>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Phone } from "./Phone";
import { Icon } from "./Icons";

const topics = [
  { title: "Log daily expenses", icon: "wallet", screen: "add", alt: "Adding a $4.50 oat latte under Food",
    detail: "Pick a category, enter the amount and add a note. Track each purchase in the currency you paid in, even offline." },
  { title: "Stay ahead of bills", icon: "bell", screen: "bills", alt: "Recurring payments with a monthly total and renewal dates",
    detail: "Check what’s due this week and see your total monthly cost. Allow notifications for reminders on the due date. Free includes three recurring payments. Pro removes the limit." },
  { title: "Keep track of IOUs", icon: "people", screen: "mayaD", alt: "Maya owes $120 after a partial repayment",
    detail: "Covered dinner? Record your friend’s share, then log each repayment. Check the balance with each person in each currency." },
  { title: "Compare months", icon: "chart", screen: "result", alt: "Pro comparison of spending in December and November",
    detail: "Compare two months side by side, see which categories changed and explore six months of spending trends with Pro." },
] as const;

export function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const topic = topics[active] ?? { screen: "home", alt: "CentRail monthly budget overview" };
  return (
    <section id="how-it-works" className="tour wrap section-space" aria-labelledby="tour-heading">
      <div id="features" className="tour-content">
        <p className="eyebrow">How it works</p>
        <h2 id="tour-heading">Your month,<br /><em>up close.</em></h2>
        <div className="topics">
          {topics.map((item, i) => (
            <div key={item.screen} className="topic">
              <button type="button" aria-expanded={active === i} aria-controls={item.screen} onClick={() => setActive(active === i ? -1 : i)}>
                <Icon name={item.icon} />{item.title}
                {item.icon === "chart" && <small>Pro</small>}
                <span aria-hidden="true">{active === i ? "−" : "+"}</span>
              </button>
              <p id={item.screen} hidden={active !== i}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="tour-visual" data-screen={topic.screen} aria-live="polite">
        <Phone key={topic.screen} screen={topic.screen} alt={topic.alt} />
      </div>
    </section>
  );
}

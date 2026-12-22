import { Brand, StoreBadge, store, Arrow, Apple } from "./AppStoreButtons";
import { MobileMenu } from "./MobileMenu";
import { Phone } from "./Phone";

const links = [
  ["Features", "#features"],
  ["Pricing", "#pricing"], ["FAQ", "#faq"],
];

export function HeroSection() {
  const navigation = links.map(([label, url]) => <a key={url} href={url}>{label}</a>);
  return (
    <section className="hero" id="hero" aria-labelledby="title">
      <header className="topbar wrap">
        <Brand />
        <nav className="desktop-links" aria-label="Main">{navigation}</nav>
        <div className="top-actions">
          <a className="get-app" href={store}><Apple /> Get the app</a>
          <MobileMenu>{navigation}</MobileMenu>
        </div>
      </header>
      <div className="hero-body wrap">
        <div className="intro">
          <h1 id="title">Know what’s<br /><em>left to spend.</em></h1>
          <p>Track everyday expenses, see your monthly budget and get reminders when bills are due. All on your iPhone.</p>
          <div className="actions">
            <StoreBadge />
            <a className="tour-link" href="#how-it-works">See how it works <Arrow down /></a>
          </div>
        </div>
        <div className="hero-art">
          <Phone screen="home" hero alt="CentRail shows $592.36 remaining from a $2,500 monthly budget after $1,907.64 spent." />
        </div>
      </div>
    </section>
  );
}

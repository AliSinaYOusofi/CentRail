import { Icon } from "./Icons";

export function Benefits() {
  return (
    <section aria-label="Benefits" className="benefits">
      <div id="why" className="wrap">
        <div><Icon name="offline" /> Works offline</div>
        <div><Icon name="lock" /> No bank login needed</div>
        <div><Icon name="infinity" /> No subscription</div>
      </div>
    </section>
  );
}

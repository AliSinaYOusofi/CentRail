import Link from "next/link";
import { Brand, eula, support } from "./AppStoreButtons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Brand />
        <nav aria-label="Footer">
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#faq">FAQ</Link>
          <a href={`mailto:${support}`}>Support</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={eula}>Apple EULA</a>
        </nav>
        <span>© {new Date().getFullYear()} CentRail</span>
      </div>
    </footer>
  );
}

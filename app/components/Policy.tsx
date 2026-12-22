import Link from "next/link";
import { Brand, support } from "./AppStoreButtons";

export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="policy">
      <header className="topbar wrap">
        <Brand />
        <Link href="/">← Back to home</Link>
      </header>
      <article>
        <p className="eyebrow">Updated December 22, 2026</p>
        <h1>{title}</h1>
        {children}
        <section>
          <h2>Changes and contact</h2>
          <p>We’ll post changes here with a new revision date. For questions, account help or privacy requests, contact Habibullah Yousofi at <a href={`mailto:${support}`}>{support}</a>. Please leave out passwords, payment details and sensitive financial records.</p>
        </section>
      </article>
    </main>
  );
}

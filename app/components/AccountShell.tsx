import { Brand } from "./AppStoreButtons";

export function AccountShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="account-shell">
      <Brand />
      <div className="account-panel">{children}</div>
    </main>
  );
}

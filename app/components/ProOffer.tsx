"use client";

import { useRef } from "react";
import { Arrow, StoreBadge } from "./AppStoreButtons";

export function ProOffer() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="plan-action" onClick={() => dialog.current?.showModal()}>
        How to unlock Pro <Arrow />
      </button>
      <dialog ref={dialog} aria-labelledby="offer-title" className="offer"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div>
          <button type="button" className="close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
          <p className="eyebrow">One-time purchase</p>
          <h3 id="offer-title">Unlock CentRail Pro</h3>
          <ol>
            <li>Open CentRail 1.0.8 or later on your iPhone. For cloud backup, sign in to the profile that will own the purchase.</li>
            <li>Go to <strong>Settings → CentRail Pro</strong> and tap <strong>View lifetime offer</strong> to see your local price.</li>
            <li>Choose <strong>Unlock for life</strong> and confirm the one-time purchase with Apple.</li>
          </ol>
          <StoreBadge />
          <p>Already purchased? Use <strong>Restore Purchases</strong> with the same Apple Account and CentRail profile.</p>
        </div>
      </dialog>
    </>
  );
}

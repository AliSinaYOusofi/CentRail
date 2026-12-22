"use client";

import { useRef, useState } from "react";

export function MobileMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="mobile-menu"
      onKeyDown={event => {
        if (event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-label="Menu" aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" width="24" height="24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 8h18M3 16h18"} />
        </svg>
      </button>
      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} onClick={() => setOpen(false)}>{children}</nav>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type Props = {
  children: React.ReactNode;
};

export default function CozyAuditPopup({ children }: Props) {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const threshold = Math.max(300, window.innerHeight * 0.45);

    const check = () => {
      const scrolled = window.scrollY || document.documentElement.scrollTop;
      if (scrolled > threshold) {
        setOpen(true);
        return true;
      }
      return false;
    };

    const onScroll = () => {
      if (check()) {
        window.removeEventListener("scroll", onScroll);
        window.clearInterval(pollId);
      }
    };

    const pollId = window.setInterval(() => {
      if (check()) {
        window.removeEventListener("scroll", onScroll);
        window.clearInterval(pollId);
      }
    }, 150);

    window.addEventListener("scroll", onScroll, { passive: true });
    check();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(pollId);
    };
  }, [dismissed]);


  if (!open || dismissed) return null;

  return (
    <div className="cozy-popup-backdrop" onClick={() => { setOpen(false); setDismissed(true); }}>
      <div className="cozy-popup-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="cozy-popup-close"
          onClick={() => {
            setOpen(false);
            setDismissed(true);
          }}
          aria-label="Close audit popup"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

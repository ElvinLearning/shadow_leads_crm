"use client";

import { useEffect, useState } from "react";

export default function HelloQuincySplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const message = "Hello Quincy";

    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(message);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // no-op
    }

    const timer = setTimeout(() => {
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // no-op
      }
      setVisible(false);
    }, 10_000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="glass border border-amber-300/30 bg-amber-500/10 p-4 text-center">
      <p className="text-sm font-semibold text-amber-200">Hello Quincy 👋</p>
      <p className="mt-1 text-xs text-zinc-300">This intro will disappear in 10 seconds.</p>
    </div>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function keyFor(pathname: string) {
  return `lifeos:draft:${pathname}`;
}

export default function FormDraftGuard() {
  const pathname = usePathname();

  useEffect(() => {
    const key = keyFor(pathname || "/");

    const restore = () => {
      try {
        const raw = sessionStorage.getItem(key);
        if (!raw) return;
        const data = JSON.parse(raw) as Record<string, string>;
        Object.entries(data).forEach(([fieldKey, value]) => {
          const el = document.querySelector(`[data-draft-key="${CSS.escape(fieldKey)}"]`) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
          if (!el) return;
          if ((el as HTMLInputElement).type === "file" || (el as HTMLInputElement).type === "password") return;
          if (document.activeElement === el) return;
          el.value = value;
        });
      } catch {}
    };

    const save = () => {
      try {
        const nodes = Array.from(document.querySelectorAll("input, textarea, select")) as Array<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
        const out: Record<string, string> = {};

        nodes.forEach((el) => {
          const input = el as HTMLInputElement;
          const type = input.type || "";
          if (["hidden", "password", "file", "checkbox", "radio", "submit", "button"].includes(type)) return;
          if (el.hasAttribute("data-no-draft")) return;

          const base = el.getAttribute("name") || el.getAttribute("id") || "";
          if (!base) return;

          const fieldKey = `${base}:${el.tagName.toLowerCase()}`;
          el.setAttribute("data-draft-key", fieldKey);

          const v = (el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
          if (String(v || "").trim().length === 0) return;
          out[fieldKey] = v;
        });

        sessionStorage.setItem(key, JSON.stringify(out));
      } catch {}
    };

    restore();

    const onInput = () => save();
    const onChange = () => save();

    document.addEventListener("input", onInput, true);
    document.addEventListener("change", onChange, true);

    const interval = setInterval(save, 5000);

    return () => {
      clearInterval(interval);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("change", onChange, true);
    };
  }, [pathname]);

  return null;
}

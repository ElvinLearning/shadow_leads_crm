"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function keyFor(pathname: string) {
  return `lifeos.v2:draft:${pathname}`;
}

function legacyKeyFor(pathname: string) {
  return `lifeos:draft:${pathname}`;
}

function readDraft(key: string, legacyKey: string) {
  try {
    return (
      sessionStorage.getItem(key) ||
      localStorage.getItem(key) ||
      sessionStorage.getItem(legacyKey) ||
      localStorage.getItem(legacyKey)
    );
  } catch {
    return null;
  }
}

function writeDraft(key: string, legacyKey: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
    localStorage.setItem(key, value);
    sessionStorage.setItem(legacyKey, value);
    localStorage.setItem(legacyKey, value);
  } catch {}
}

export default function FormDraftGuard() {
  const pathname = usePathname();

  useEffect(() => {
    const key = keyFor(pathname || "/");
    const legacyKey = legacyKeyFor(pathname || "/");

    const restore = () => {
      try {
        const raw = readDraft(key, legacyKey);
        if (!raw) return;
        const data = JSON.parse(raw) as Record<string, string>;

        Object.entries(data).forEach(([fieldKey, value]) => {
          const [base, tag] = fieldKey.split(":");
          const selector = `${tag || "input"}[name="${CSS.escape(base)}"], ${tag || "input"}#${CSS.escape(base)}`;
          const el = document.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
          if (!el) return;

          const input = el as HTMLInputElement;
          if (["file", "password", "hidden"].includes(input.type || "")) return;
          if (document.activeElement === el) return;

          el.value = value;
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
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
          if ((el as Element).closest("[data-no-draft-scope='true']")) return;

          const base = el.getAttribute("name") || el.getAttribute("id") || "";
          if (!base) return;

          const fieldKey = `${base}:${el.tagName.toLowerCase()}`;
          const v = (el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
          if (String(v || "").trim().length === 0) return;
          out[fieldKey] = v;
        });

        writeDraft(key, legacyKey, JSON.stringify(out));
      } catch {}
    };

    restore();
    const restoreTimer = setTimeout(restore, 250);

    const onInput = () => save();
    const onChange = () => save();
    const onBeforeUnload = () => save();

    document.addEventListener("input", onInput, true);
    document.addEventListener("change", onChange, true);
    window.addEventListener("beforeunload", onBeforeUnload);

    const interval = setInterval(save, 3000);

    return () => {
      clearTimeout(restoreTimer);
      clearInterval(interval);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("change", onChange, true);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [pathname]);

  return null;
}

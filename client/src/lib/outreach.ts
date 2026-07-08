// Outreach helpers for a DM/email-first workflow.
//
// The team moved away from cold calling (unreliable numbers, instant hang-ups)
// toward Instagram DMs and email. These helpers normalize handles, build the
// right deep links, and produce ready-to-paste message templates for the two
// Cozy Digital offers.

export type Offer = "website" | "aiAcademy";

export const OFFER_LABEL: Record<Offer, string> = {
  website: "Own website",
  aiAcademy: "AI Advantage Blueprint",
};

/** Strip a leading @, a full instagram URL, or trailing slashes down to the bare handle. */
export function normalizeHandle(raw?: string | null): string | null {
  if (!raw) return null;
  let h = raw.trim();
  if (!h) return null;
  // Pull the handle out of a pasted profile URL.
  const urlMatch = h.match(/instagram\.com\/([^/?#]+)/i);
  if (urlMatch) h = urlMatch[1];
  h = h.replace(/^@+/, "").replace(/\/+$/, "").trim();
  return h || null;
}

/** Public profile URL for a handle. */
export function profileUrl(handle?: string | null): string | null {
  const h = normalizeHandle(handle);
  return h ? `https://instagram.com/${h}` : null;
}

/**
 * Instagram's official DM deep link. Opens a direct-message thread with the
 * user in the app (or web). Note: Instagram does not allow pre-filling DM text,
 * so we copy the message to the clipboard for the rep to paste.
 */
export function dmUrl(handle?: string | null): string | null {
  const h = normalizeHandle(handle);
  return h ? `https://ig.me/m/${h}` : null;
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] || "there";
}

/**
 * First-touch DM. Positioning per the playbook: never "quit Etsy/Shopify" —
 * lead with owning your brand and customer list.
 */
export function firstDm(offer: Offer, opts: { name: string; company?: string | null }): string {
  const who = firstName(opts.name);
  const brand = opts.company?.trim();
  if (offer === "aiAcademy") {
    return (
      `Hey ${who}! Came across ${brand ? brand : "your page"} and it's clear you're already ` +
      `creating content and running a real business. We just launched the AI Advantage Blueprint ` +
      `for small business owners who want to use AI for content, customer replies, follow-ups, ` +
      `reviews, and simple automations — no coding. I think it could save you a ton of time. ` +
      `Want me to send over the details?`
    );
  }
  return (
    `Hey ${who}! I came across ${brand ? brand : "your shop"} and your products already look ` +
    `like they have real demand. I noticed you're mainly sending people through a third-party ` +
    `platform — that works, but you may be leaving money and customer ownership on the table. ` +
    `Cozy Digital helps small business owners build their own branded website and simple AI ` +
    `systems so they can look more professional, capture leads, and make selling easier. ` +
    `Would you be open to a quick free audit?`
  );
}

/** Follow-up DM for when the first message gets no reply. */
export function followUpDm(offer: Offer, opts: { name: string; company?: string | null }): string {
  const who = firstName(opts.name);
  if (offer === "aiAcademy") {
    return (
      `Hey ${who}, just circling back! No pressure at all — if using AI to handle content and ` +
      `customer replies sounds useful, I can send a short overview of the AI Advantage Blueprint ` +
      `so you can see if it fits. Want me to drop it here?`
    );
  }
  return (
    `Hey ${who}, following up on my last note. I put together a quick, no-obligation audit that ` +
    `shows what your own branded site could look like and how it'd help you capture leads. ` +
    `Happy to send it over — want me to?`
  );
}

/** Email subject line for the initial outreach. */
export function emailSubject(offer: Offer, company?: string | null): string {
  const brand = company?.trim();
  return offer === "aiAcademy"
    ? `Save hours with AI${brand ? ` — for ${brand}` : ""}`
    : `Your own branded website${brand ? ` for ${brand}` : ""}`;
}

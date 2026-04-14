export function normalizeInstagramHandle(input?: string | null) {
  const s = String(input || "").trim();
  if (!s) return "";

  let handle = s
    .replace(/^https?:\/\/((www|m)\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .split(/[/?#]/)[0]
    .trim();

  handle = handle.replace(/[^a-zA-Z0-9._]/g, "");
  if (!handle) return "";
  if (handle.length < 2 || handle.length > 30) return "";

  const h = handle.toLowerCase();
  const blocked = new Set(["p", "reel", "reels", "stories", "explore", "about", "accounts", "developer", "www"]);
  if (blocked.has(h)) return "";
  if (h.endsWith(".php") || h.endsWith(".js") || h.endsWith(".json") || h.endsWith(".css")) return "";

  return handle;
}

export function instagramUrl(input?: string | null) {
  const handle = normalizeInstagramHandle(input);
  return handle ? `https://instagram.com/${handle}` : "";
}

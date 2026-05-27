export function maskPhone(phone?: string | null): string {
  if (!phone) return "—";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return "•".repeat(Math.max(digits.length, 4));
  return `••• ••• ${digits.slice(-4)}`;
}

export function maskEmail(email?: string | null): string {
  if (!email) return "—";
  const [local, domain] = email.split("@");
  if (!domain) return "•".repeat(Math.min(email.length, 8));
  const localMasked =
    local.length <= 2 ? "•".repeat(local.length) : `${local[0]}${"•".repeat(Math.max(local.length - 2, 1))}${local[local.length - 1]}`;
  const [domainName, ...tldParts] = domain.split(".");
  const tld = tldParts.join(".");
  const dn = domainName.length <= 2 ? "•".repeat(domainName.length) : `${"•".repeat(domainName.length - 1)}${domainName.slice(-1)}`;
  return tld ? `${localMasked}@${dn}.${tld}` : `${localMasked}@${dn}`;
}

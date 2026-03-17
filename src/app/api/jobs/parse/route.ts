import { NextResponse } from "next/server";

function decodeHtml(input: string) {
  return input
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function cleanText(input: string) {
  return decodeHtml(
    input
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
}

function extract(html: string, re: RegExp) {
  const m = html.match(re);
  return m?.[1]?.trim() || "";
}

function pickSection(text: string, heading: string) {
  const re = new RegExp(`${heading}[:\s-]*([\\s\\S]{0,1200})`, "i");
  const m = text.match(re);
  return m?.[1]?.split(/\b(?:requirements?|qualifications?|benefits?|about us|apply now)\b/i)[0]?.trim() || "";
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const url = searchParams.get("url")?.trim();
    if (!url || !/^https?:\/\//i.test(url)) {
      return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
    }

    const res = await fetch(url, {
      headers: {
        "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125 Safari/537.36",
        accept: "text/html,application/xhtml+xml",
      },
    });

    if (!res.ok) {
      return NextResponse.json({ error: `Failed to fetch (${res.status})` }, { status: 400 });
    }

    const html = await res.text();
    const text = cleanText(html);

    const pageTitle =
      extract(html, /<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["'][^>]*>/i) ||
      extract(html, /<title[^>]*>([^<]+)<\/title>/i);

    const roleFromH1 = extract(html, /<h1[^>]*>([^<]{3,120})<\/h1>/i);
    const role = roleFromH1 || pageTitle.split("|")[0].split("-")[0].trim();

    let company =
      extract(html, /<meta[^>]*property=["']og:site_name["'][^>]*content=["']([^"']+)["'][^>]*>/i) ||
      "";

    if (!company && /\sat\s/i.test(pageTitle)) {
      company = pageTitle.split(/\sat\s/i)[1]?.split(/[|\-]/)[0]?.trim() || "";
    }

    const locationMatch = text.match(/(?:location|based in|office)[:\s-]{0,10}([A-Za-z .,-]{3,60})/i);
    const location = locationMatch?.[1]?.trim() || (text.match(/\bRemote\b/i) ? "Remote" : "");

    const salaryMatch = text.match(/\$\s?\d[\d,]*(?:\s?[–-]\s?\$?\d[\d,]*)?(?:\s?(?:per year|year|hr|hour))?/i);
    const salary = salaryMatch?.[0] || "";

    const description =
      extract(html, /<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i) ||
      text.slice(0, 700);

    const responsibilities = pickSection(text, "responsibilities") || pickSection(text, "what you'll do") || "";
    const requirements = pickSection(text, "requirements") || pickSection(text, "qualifications") || "";

    return NextResponse.json({
      company,
      role,
      location,
      salary,
      link: url,
      description,
      responsibilities,
      requirements,
      notes: "Autofilled from job URL — review before saving.",
    });
  } catch (e) {
    return NextResponse.json({ error: `Parser failed: ${String(e)}` }, { status: 500 });
  }
}

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY" }, { status: 500 });
    }

    const body = await req.json();
    const business = String(body.business || "Local service business");
    const offer = String(body.offer || "Social media growth services");
    const audience = String(body.audience || "Local business owners");
    const platform = String(body.platform || "Instagram Reels");
    const tone = String(body.tone || "Premium, direct-response");

    const prompt = `You are a direct-response social strategist. Create an ad clip factory output for ${business}.
Offer: ${offer}
Audience: ${audience}
Platform: ${platform}
Tone: ${tone}

Return JSON with this shape:
{
  "angles": [{"name":"","hook":"","concept":"","cta":""}],
  "shot_list": [""],
  "on_screen_text": [""],
  "captions": [""],
  "hashtags": [""]
}

Rules:
- 8 angles
- Hooks under 12 words
- CTA must be specific
- Keep premium tone`;

    const model = "gemini-2.5-flash";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );

    if (!res.ok) {
      const t = await res.text();
      return NextResponse.json({ error: `Gemini error: ${t}` }, { status: 500 });
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { raw: text };
    }

    return NextResponse.json({ ok: true, result: parsed });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Unknown error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";

type GradeResult = {
  name: string;
  overall: number;
  verdict: "Keep" | "Revise" | "Cut";
  quickRead: string;
  scores: {
    brandFit: number;
    readability: number;
    ctaStrength: number;
    hierarchy: number;
    offerClarity: number;
    conversion: number;
  };
  topFixes: string[];
};

function seededScore(seed: string, min: number, max: number) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const range = max - min + 1;
  return min + (hash % range);
}

function verdictFor(score: number): GradeResult["verdict"] {
  if (score >= 85) return "Keep";
  if (score >= 70) return "Revise";
  return "Cut";
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const caption = String(formData.get("caption") || "").trim();
    const niche = String(formData.get("niche") || "Barbershop");
    const goal = String(formData.get("goal") || "Bookings");

    const files = formData
      .getAll("images")
      .filter((item): item is File => item instanceof File && item.size > 0);

    const imageUrl = String(formData.get("imageUrl") || "").trim();

    const inputs = files.length
      ? files.map((file) => ({ name: file.name, seed: `${file.name}-${file.size}-${caption}-${niche}-${goal}` }))
      : imageUrl
      ? [{ name: "Image URL", seed: `${imageUrl}-${caption}-${niche}-${goal}` }]
      : [];

    if (!inputs.length) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const results: GradeResult[] = inputs.map((item) => {
      const brandFit = seededScore(`${item.seed}-brand`, 72, 95);
      const readability = seededScore(`${item.seed}-readability`, 68, 94);
      const ctaStrength = seededScore(`${item.seed}-cta`, 65, 93);
      const hierarchy = seededScore(`${item.seed}-hierarchy`, 70, 95);
      const offerClarity = seededScore(`${item.seed}-offer`, 67, 92);
      const conversion = seededScore(`${item.seed}-conversion`, 66, 93);
      const overall = Math.round((brandFit + readability + ctaStrength + hierarchy + offerClarity + conversion) / 6);
      const verdict = verdictFor(overall);

      const topFixes = [
        readability < 80 ? "Tighten text spacing and improve readability." : "Keep text spacing consistent.",
        ctaStrength < 80 ? "Make the CTA clearer and stronger." : "CTA is working, keep it simple.",
        brandFit < 80 ? `Push the design closer to a ${niche.toLowerCase()} audience.` : `Brand fit is solid for ${niche.toLowerCase()} content.`,
      ];

      return {
        name: item.name,
        overall,
        verdict,
        quickRead: `${goal} focused post with ${overall >= 85 ? "strong" : overall >= 70 ? "decent" : "weak"} conversion potential.`,
        scores: { brandFit, readability, ctaStrength, hierarchy, offerClarity, conversion },
        topFixes,
      };
    });

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json({ error: `Failed to grade posts: ${String(error)}` }, { status: 500 });
  }
}

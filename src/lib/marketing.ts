export type MoneyPlanTask = {
  id: string;
  day: number;
  title: string;
  details: string;
  priority: "high" | "medium" | "low";
};

export const moneyPlan14Days: MoneyPlanTask[] = [
  { id: "d1-niche", day: 1, title: "Pick one niche", details: "Choose one: barbers, dental, medspa, auto. No broad targeting.", priority: "high" },
  { id: "d1-offer", day: 1, title: "Define one offer", details: "Lead-gen starter: landing page + ads + follow-up.", priority: "high" },
  { id: "d2-positioning", day: 2, title: "Write positioning statement", details: "I help [niche] get [result] in [timeframe].", priority: "high" },
  { id: "d2-pricing", day: 2, title: "Set pricing", details: "Starter setup + monthly management + optional upsell.", priority: "high" },
  { id: "d3-site", day: 3, title: "Build simple sales page", details: "Offer, proof, CTA, booking form, clear guarantee.", priority: "high" },
  { id: "d4-stack", day: 4, title: "Set up tools", details: "Meta/Google accounts, analytics, CRM tracker.", priority: "medium" },
  { id: "d5-leadlist", day: 5, title: "Build 100-lead list", details: "Local businesses in target niche.", priority: "high" },
  { id: "d6-outreach", day: 6, title: "Send first 20 outreaches", details: "Personalized with one specific observation per lead.", priority: "high" },
  { id: "d7-followup", day: 7, title: "Send follow-up wave", details: "Follow up all non-responders with concise value add.", priority: "high" },
  { id: "d8-audit", day: 8, title: "Deliver 3 mini audits", details: "Show quick wins, CTA clarity, and lead capture gaps.", priority: "high" },
  { id: "d9-calls", day: 9, title: "Book and run sales calls", details: "Focus on pain, offer fit, timeline, next step.", priority: "high" },
  { id: "d10-close", day: 10, title: "Close first pilot client", details: "14-day pilot with clear KPI target.", priority: "high" },
  { id: "d11-launch", day: 11, title: "Launch first campaign", details: "Ads + landing page + lead routing active.", priority: "high" },
  { id: "d12-report", day: 12, title: "Create weekly report template", details: "Spend, CPL, leads, appointments, close rate.", priority: "medium" },
  { id: "d13-proof", day: 13, title: "Capture proof asset", details: "Screenshot metrics + testimonial quote.", priority: "medium" },
  { id: "d14-scale", day: 14, title: "Raise outreach and pricing", details: "Repeat outreach with improved messaging and stronger price anchor.", priority: "high" },
];

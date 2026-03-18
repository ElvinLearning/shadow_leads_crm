export type MoneyPlanTask = {
  id: string;
  day: number;
  title: string;
  details: string;
  priority: "high" | "medium" | "low";
};

export type MvpTask = {
  id: string;
  phase: "build" | "launch";
  title: string;
  details: string;
  priority: "high" | "medium" | "low";
};

export const barberPositioning = "I help barbershops book more appointments with a simple funnel: landing page + ads + follow-up.";

export const barberOffer = {
  name: "Barber Lead-Gen Starter",
  setup: "$300-$500 one-time",
  monthly: "$400-$800 management",
  includes: [
    "One conversion landing page",
    "One local ad campaign",
    "Lead capture form + text/email follow-up",
    "Weekly KPI report (spend, leads, booked appts)",
  ],
};

export const barberOutreachScript = `Hey [Name] — I checked out [Shop Name]. Quick thought: with a cleaner booking funnel + local ads, you could consistently add more weekly appointments.\n\nI built a simple system for barbershops: landing page + ads + follow-up.\n\nWant a free 3-point audit for your shop?`;

export const moneyPlan14Days: MoneyPlanTask[] = [
  { id: "d1-niche", day: 1, title: "Pick one niche", details: "Locked: barbershops only. No broad targeting.", priority: "high" },
  { id: "d1-offer", day: 1, title: "Define one offer", details: "Barber Lead-Gen Starter: landing page + ads + follow-up.", priority: "high" },
  { id: "d2-positioning", day: 2, title: "Finalize barber positioning", details: "Use one clear promise: more booked appointments.", priority: "high" },
  { id: "d2-pricing", day: 2, title: "Set pricing", details: "Setup + monthly management + optional upsell.", priority: "high" },
  { id: "d3-site", day: 3, title: "Build barber-focused sales page", details: "Offer, proof, CTA, booking form, guarantee.", priority: "high" },
  { id: "d4-stack", day: 4, title: "Set up tools", details: "Meta ads, analytics, lead tracker, booking follow-up.", priority: "medium" },
  { id: "d5-leadlist", day: 5, title: "Build 100 barbershop lead list", details: "Target Chicago + nearby suburbs first.", priority: "high" },
  { id: "d6-outreach", day: 6, title: "Send first 20 barber outreaches", details: "Personalized with one observation per shop.", priority: "high" },
  { id: "d7-followup", day: 7, title: "Send follow-up wave", details: "Follow up all non-responders with a clear value add.", priority: "high" },
  { id: "d8-audit", day: 8, title: "Deliver 3 barber mini audits", details: "Show booking friction + quick wins.", priority: "high" },
  { id: "d9-calls", day: 9, title: "Book and run barber sales calls", details: "Pain -> solution -> pilot -> close.", priority: "high" },
  { id: "d10-close", day: 10, title: "Close first pilot barbershop", details: "14-day pilot with booking KPI target.", priority: "high" },
  { id: "d11-launch", day: 11, title: "Launch first campaign", details: "Ads + landing page + lead routing active.", priority: "high" },
  { id: "d12-report", day: 12, title: "Create weekly barber report", details: "Spend, CPL, leads, bookings, show rate.", priority: "medium" },
  { id: "d13-proof", day: 13, title: "Capture proof asset", details: "Screenshot booked appointments + testimonial.", priority: "medium" },
  { id: "d14-scale", day: 14, title: "Scale outreach and pricing", details: "Increase volume, tighten pitch, raise anchor price.", priority: "high" },
];

export const barberMvpTasks: MvpTask[] = [
  { id: "mvp-build-1", phase: "build", title: "Create intake form", details: "Collect client name, phone, appointment date/time, barber location.", priority: "high" },
  { id: "mvp-build-2", phase: "build", title: "Set reminder automation", details: "Send reminders at T-24h and T-2h with confirmation link/text.", priority: "high" },
  { id: "mvp-build-3", phase: "build", title: "Handle no-response branch", details: "If no confirm, send follow-up and offer quick reschedule.", priority: "high" },
  { id: "mvp-build-4", phase: "build", title: "Build mini reporting sheet", details: "Track booked, confirmed, no-show, rescheduled by day.", priority: "medium" },
  { id: "mvp-launch-1", phase: "launch", title: "Create one-page product pitch", details: "Clear promise: reduce no-shows + boost kept appointments.", priority: "high" },
  { id: "mvp-launch-2", phase: "launch", title: "Offer 3 pilot installs", details: "Target 3 shops with a low-risk trial.", priority: "high" },
  { id: "mvp-launch-3", phase: "launch", title: "Collect proof in 7 days", details: "Capture baseline no-show rate vs after-install outcomes.", priority: "high" },
  { id: "mvp-launch-4", phase: "launch", title: "Package recurring plan", details: "Convert pilots into monthly support + optimization.", priority: "medium" },
];

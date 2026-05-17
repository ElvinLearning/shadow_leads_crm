export type AgentRole = {
  id: string;
  name: string;
  codename: string;
  mission: string;
  cadence: string;
  outputs: string[];
  handoffTo: string[];
  status: "active" | "standby";
};

export const agentTeam: AgentRole[] = [
  {
    id: "scout",
    name: "Scout Agent",
    codename: "Radar",
    mission: "Find high-fit jobs and local client leads, score them, and push them into Inbox.",
    cadence: "Daily @ 7:00 AM",
    outputs: ["Top 10 discovered jobs", "Top 5 discovered leads", "Change summary since yesterday"],
    handoffTo: ["resume", "outreach", "planner"],
    status: "active",
  },
  {
    id: "resume",
    name: "Resume Agent",
    codename: "Forge",
    mission: "Tailor resume bullets + cover letters for top roles from Inbox.",
    cadence: "Mon-Fri @ 6:00 PM",
    outputs: ["3 tailored resumes", "3 cover letter drafts", "Interview talking points"],
    handoffTo: ["planner"],
    status: "active",
  },
  {
    id: "outreach",
    name: "Outreach Agent",
    codename: "Spark",
    mission: "Draft personalized outreach scripts for website leads and follow-ups.",
    cadence: "Tue/Thu @ 7:30 PM",
    outputs: ["5 cold outreach drafts", "5 follow-up scripts", "Objection handling notes"],
    handoffTo: ["planner"],
    status: "active",
  },
  {
    id: "planner",
    name: "Planner Agent",
    codename: "Northstar",
    mission: "Convert all outputs into weekly execution priorities and reminders.",
    cadence: "Sunday @ 8:00 PM",
    outputs: ["Weekly priorities", "Daily focus blocks", "Risk/blocked items"],
    handoffTo: ["builder"],
    status: "active",
  },
  {
    id: "brand-reviewer",
    name: "Brand Reviewer Agent",
    codename: "Lens",
    mission: "Reviews images/posts for AK Marlowe + Cozy Digital against brand fit, readability, and conversion quality with strict fix-first feedback.",
    cadence: "On demand",
    outputs: ["Scorecards by post", "Top 3 priority fixes", "Launch-ready keep/revise/cut verdicts"],
    handoffTo: ["builder"],
    status: "active",
  },
  {
    id: "builder",
    name: "Builder Agent",
    codename: "Shipwright",
    mission: "Implements product upgrades in Life OS and ships tested updates.",
    cadence: "On demand",
    outputs: ["Feature commits", "UI/UX upgrades", "Bug fixes + migrations"],
    handoffTo: [],
    status: "active",
  },
];

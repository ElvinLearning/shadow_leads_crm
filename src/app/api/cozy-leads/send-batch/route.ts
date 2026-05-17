import { prisma } from "@/lib/prisma";
import { exec } from "child_process";
import { promisify } from "util";
import { randomBytes } from "crypto";

const execAsync = promisify(exec);

const BATCH_SIZE = 10;
const FROM_EMAIL = "cozydigital.out@gmail.com";
const FROM_NAME = "Cozy Digital";

function isValidEmail(email?: string | null) {
  if (!email) return false;
  const e = String(email).trim().toLowerCase();
  if (e.length < 6 || e.length > 254) return false;
  if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e)) return false;
  if (e.includes("..")) return false;
  const [local, domain] = e.split("@");
  if (!local || !domain) return false;
  if (local.startsWith(".") || local.endsWith(".")) return false;
  if (domain.startsWith("-") || domain.endsWith("-")) return false;
  const blockedDomains = new Set(["example.com", "test.com", "email.com", "domain.com"]);
  if (blockedDomains.has(domain)) return false;
  const labels = domain.split(".");
  if (labels.some((l) => !l || l.startsWith("-") || l.endsWith("-"))) return false;
  return true;
}

function buildEmailBody(lead: { business: string; name: string }) {
  const shop = (lead.business || "your shop").trim();
  const greeting = lead.name && lead.name !== "Business Owner" ? lead.name.trim() : "there";

  return `Hi ${greeting},

I help barbershops reduce no-shows and fill last-minute openings automatically \u2014 clients get text reminders and can rebook in seconds.

I came across ${shop} and wanted to see if no-shows are something you deal with. Would you be open to a quick chat about it?

Best regards,
Cozy Digital
cozydigital.out@gmail.com`;
}

function sanitizeForHeredoc(s: string) {
  // Replace backticks and dollar signs that could cause shell expansion issues
  // even though the heredoc is quoted, being extra safe
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`");
}

export async function POST() {
  const allLeads = await prisma.clientLead.findMany({
    where: {
      stage: "lead",
      contactEmail: { not: null },
      cozyOutreachSentAt: null,
    },
    orderBy: { discoveredAt: "asc" },
  });

  const validLeads = allLeads.filter((l) => isValidEmail(l.contactEmail));
  const batch = validLeads.slice(0, BATCH_SIZE);

  if (batch.length === 0) {
    return Response.json({
      sent: 0,
      total: 0,
      message: "No uncontacted leads with valid emails found.",
      results: [],
    });
  }

  const results: { id: string; business: string; email: string; status: string }[] = [];

  for (const lead of batch) {
    const subject = sanitizeForHeredoc(`Quick question about ${lead.business}`);
    const body = sanitizeForHeredoc(buildEmailBody(lead));
    const email = sanitizeForHeredoc(lead.contactEmail!);

    // Use a unique random delimiter so body content can't terminate the heredoc
    const delim = `EOF_${randomBytes(6).toString("hex")}`;

    try {
      const cmd = `cat << '${delim}' | himalaya message send
From: ${FROM_NAME} <${FROM_EMAIL}>
To: ${email}
Subject: ${subject}

${body}
${delim}`;

      await execAsync(cmd, {
        timeout: 30000,
        env: { ...process.env, HOME: process.env.HOME },
      });

      await prisma.clientLead.update({
        where: { id: lead.id },
        data: { stage: "contacted", cozyOutreachSentAt: new Date() },
      });

      results.push({
        id: lead.id,
        business: lead.business,
        email: lead.contactEmail!,
        status: "sent",
      });
    } catch (err) {
      const errStr = String(err);
      // Mask any potential credential leaks from himalaya
      const safeErr = errStr
        .replace(/security find-generic-password[^"\n]*/g, "[auth-cmd-redacted]")
        .slice(0, 200);

      results.push({
        id: lead.id,
        business: lead.business,
        email: lead.contactEmail!,
        status: `failed: ${safeErr}`,
      });
    }
  }

  const sent = results.filter((r) => r.status === "sent").length;

  return Response.json({
    sent,
    total: batch.length,
    message: `Sent ${sent}/${batch.length} emails.`,
    results,
  });
}

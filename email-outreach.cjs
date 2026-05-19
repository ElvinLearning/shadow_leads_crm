/**
 * Cozy Digital — Personalized Email Outreach Script
 *
 * Fetches leads from your local CRM, generates a personalized email
 * for each one, and either:
 *   - Sends via Gmail SMTP (nodemailer)
 *   - Or exports a CSV you can import into Mailchimp / Instantly / etc.
 *
 * Usage:
 *   node email-outreach.cjs --mode=preview     # Print first 5 emails to console
 *   node email-outreach.cjs --mode=csv         # Export leads-emails.csv
 *   node email-outreach.cjs --mode=send        # Send live (requires SMTP config)
 *   node email-outreach.cjs --mode=send --limit=10  # Send to first 10 only
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// ── Config ────────────────────────────────────────────────────────────────────
const CONFIG = {
  leadsUrl: 'http://100.125.201.43:3000/cozy-leads',

  from: {
    name: 'Quincy @ Cozy Digital',
    email: 'hello@cozydigital.org', // swap with your real sending address
  },

  guideUrl: 'https://www.cozydigital.org/free-guide', // update once live

  // SMTP config — only needed for --mode=send
  // Uses Gmail app password. Get one at: myaccount.google.com/apppasswords
  smtp: {
    host: 'smtp.gmail.com',
    port: 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },

  delayMs: 1500, // delay between sends to avoid spam filters
};

// ── Business type detection ───────────────────────────────────────────────────
function detectBizType(name = '') {
  const n = name.toLowerCase();
  if (n.includes('barber') || n.includes('fade') || n.includes('cuts') || n.includes('clippers') || n.includes('shave')) return 'barbershop';
  if (n.includes('salon') || n.includes('hair') || n.includes('beauty') || n.includes('studio') || n.includes('blow') || n.includes('style') || n.includes('curl')) return 'salon';
  if (n.includes('spa') || n.includes('wellness') || n.includes('skin')) return 'spa';
  if (n.includes('boutique') || n.includes('shop') || n.includes('store')) return 'boutique';
  return 'business';
}

function bizTypeLabel(type) {
  const labels = {
    barbershop: 'barbershop',
    salon: 'hair salon',
    spa: 'spa',
    boutique: 'boutique',
    business: 'business',
  };
  return labels[type] || 'business';
}

// ── Email template ─────────────────────────────────────────────────────────────
function buildEmail(lead) {
  const { businessName, email } = lead;
  const bizType = detectBizType(businessName);
  const typeLabel = bizTypeLabel(bizType);

  const subject = `Quick question about ${businessName}'s online growth`;

  const htmlBody = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: Inter, Arial, sans-serif; font-size: 15px; color: #222; line-height: 1.7; max-width: 560px; margin: 0 auto; padding: 24px; }
  .highlight { background: #f5c518; padding: 2px 6px; border-radius: 4px; font-weight: 700; }
  .guide-box { background: #f9f7f3; border-left: 4px solid #f5c518; padding: 16px 20px; border-radius: 0 8px 8px 0; margin: 20px 0; }
  .guide-box h3 { margin: 0 0 8px; font-size: 15px; }
  .guide-box ul { margin: 6px 0 0 16px; padding: 0; font-size: 14px; color: #444; }
  .guide-box li { margin-bottom: 3px; }
  .cta-btn { display: inline-block; background: #1a1810; color: #fff !important; padding: 12px 24px; border-radius: 8px; font-weight: 700; text-decoration: none; margin: 12px 0; }
  .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #eee; font-size: 12px; color: #888; }
</style>
</head>
<body>

<p>Hey ${businessName} team,</p>

<p>I came across your ${typeLabel} and wanted to reach out directly.</p>

<p>We're <strong>Cozy Digital</strong> — a small agency that helps ${typeLabel}s and local businesses grow their client base online through better websites, paid ads, and local SEO. We work specifically with businesses like yours.</p>

<p>I put together a free guide that covers the <span class="highlight">10 most common reasons</span> local businesses aren't growing online — and exactly how to fix each one. Most of these take less than a day to address.</p>

<div class="guide-box">
  <h3>🎁 Free Guide: Top 10 Reasons Your Business Isn't Growing Online</h3>
  <ul>
    <li>Why your website isn't converting visitors into customers</li>
    <li>The Google Business mistake costing you new clients</li>
    <li>Why paid ads aren't working (and the $10/day fix)</li>
    <li>+ 7 more with specific action steps</li>
  </ul>
</div>

<a href="${CONFIG.guideUrl}" class="cta-btn">Get the Free Guide →</a>

<p>No strings attached — just thought it might be useful for ${businessName}.</p>

<p>If you ever want to talk through what's working (or not) for your online presence, I'm happy to jump on a quick call. No pitch, just a conversation.</p>

<p>— Quincy<br>
<strong>Cozy Digital</strong><br>
<a href="https://www.cozydigital.org">www.cozydigital.org</a></p>

<div class="footer">
  You're receiving this because we thought our work might be relevant to ${businessName}.<br>
  <a href="#">Unsubscribe</a>
</div>

</body>
</html>
`;

  const textBody = `Hey ${businessName} team,

I came across your ${typeLabel} and wanted to reach out directly.

We're Cozy Digital — a small agency that helps ${typeLabel}s and local businesses grow their client base online through better websites, paid ads, and local SEO.

I put together a free guide covering the 10 most common reasons local businesses aren't growing online — and how to fix each one:

👉 ${CONFIG.guideUrl}

No strings attached. If you'd ever want to chat about what's working for ${businessName}'s online presence, I'm happy to jump on a quick call.

— Quincy
Cozy Digital
www.cozydigital.org

To unsubscribe, reply with "unsubscribe".
`;

  return { subject, htmlBody, textBody, to: email };
}

// ── Parse leads from HTML ─────────────────────────────────────────────────────
function parseLeads(html) {
  const leads = [];

  // Extract business names from Next.js RSC payload
  const nameMatches = [...html.matchAll(/"font-medium"[^}]*?"children":"([^"]{2,60})"/g)];
  const emailMatches = [...html.matchAll(/([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/g)];

  // Filter out non-lead emails
  const skipEmails = new Set(['sentry', 'wixpress', 'example', 'cozydigital', 'gmail.com'.slice(-3)]);
  const validEmails = [...new Set(
    emailMatches
      .map(m => m[1].toLowerCase().trim())
      .filter(e =>
        !e.includes('sentry') &&
        !e.includes('wixpress') &&
        !e.includes('.jpg') &&
        !e.includes('.png') &&
        !e.includes('andy@orbitmedia') &&
        !e.includes('alicia@coaching') &&
        !e.includes('cozydigital')
      )
  )];

  // Extract rows: business name + email pairs
  // Use regex to find rows that have both a business name and nearby email
  const rowPattern = /"children":"([^"]{3,60})"[^]*?([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/g;
  const seen = new Set();
  let match;

  while ((match = rowPattern.exec(html)) !== null) {
    const biz = match[1];
    const email = match[2].toLowerCase();

    if (
      seen.has(email) ||
      email.includes('sentry') ||
      email.includes('wixpress') ||
      email.includes('.jpg') ||
      email.includes('.png') ||
      biz.length < 3 ||
      biz.includes('className') ||
      biz.includes('children') ||
      biz.includes('px-') ||
      biz.includes('text-')
    ) continue;

    seen.add(email);
    leads.push({ businessName: biz, email });
  }

  // Dedupe by email
  const deduped = [];
  const seenEmails = new Set();
  for (const lead of leads) {
    if (!seenEmails.has(lead.email)) {
      seenEmails.add(lead.email);
      deduped.push(lead);
    }
  }

  return deduped;
}

// ── Fetch leads ────────────────────────────────────────────────────────────────
function fetchLeads() {
  return new Promise((resolve, reject) => {
    http.get(CONFIG.leadsUrl, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(parseLeads(data)));
    }).on('error', reject);
  });
}

// ── Export CSV ────────────────────────────────────────────────────────────────
function exportCsv(leads) {
  const rows = [['Business Name', 'Email', 'Subject', 'Business Type']];
  for (const lead of leads) {
    const email = buildEmail(lead);
    const bizType = detectBizType(lead.businessName);
    rows.push([
      `"${lead.businessName.replace(/"/g, '""')}"`,
      lead.email,
      `"${email.subject.replace(/"/g, '""')}"`,
      bizType,
    ]);
  }
  const csv = rows.map(r => r.join(',')).join('\n');
  const outPath = path.join(__dirname, 'leads-emails.csv');
  fs.writeFileSync(outPath, csv);
  console.log(`\n✅ CSV exported: ${outPath}`);
  console.log(`   ${leads.length} leads ready to import into Mailchimp / Instantly / Apollo\n`);
}

// ── Send emails (requires nodemailer) ─────────────────────────────────────────
async function sendEmails(leads, limit) {
  let nodemailer;
  try {
    nodemailer = require('nodemailer');
  } catch {
    console.error('\n❌ nodemailer not installed. Run: npm install nodemailer\n');
    process.exit(1);
  }

  if (!CONFIG.smtp.user || !CONFIG.smtp.pass) {
    console.error('\n❌ SMTP credentials missing. Set SMTP_USER and SMTP_PASS env vars.\n');
    console.error('Example:');
    console.error('  SMTP_USER=you@gmail.com SMTP_PASS=yourapppassword node email-outreach.cjs --mode=send\n');
    process.exit(1);
  }

  const transporter = nodemailer.createTransport({
    host: CONFIG.smtp.host,
    port: CONFIG.smtp.port,
    secure: false,
    auth: { user: CONFIG.smtp.user, pass: CONFIG.smtp.pass },
  });

  const batch = limit ? leads.slice(0, limit) : leads;
  console.log(`\n📧 Sending ${batch.length} emails...\n`);

  let sent = 0, failed = 0;
  for (const lead of batch) {
    const email = buildEmail(lead);
    try {
      await transporter.sendMail({
        from: `"${CONFIG.from.name}" <${CONFIG.from.email}>`,
        to: email.to,
        subject: email.subject,
        text: email.textBody,
        html: email.htmlBody,
      });
      console.log(`  ✅ Sent → ${lead.businessName} <${lead.email}>`);
      sent++;
    } catch (err) {
      console.log(`  ❌ Failed → ${lead.email}: ${err.message}`);
      failed++;
    }
    await new Promise(r => setTimeout(r, CONFIG.delayMs));
  }

  console.log(`\nDone. Sent: ${sent} | Failed: ${failed}\n`);
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  const args = process.argv.slice(2);
  const mode = (args.find(a => a.startsWith('--mode=')) || '--mode=preview').split('=')[1];
  const limit = parseInt((args.find(a => a.startsWith('--limit=')) || '--limit=0').split('=')[1]);

  console.log('\n🌿 Cozy Digital — Email Outreach\n');
  console.log('Fetching leads from CRM...');

  let leads;
  try {
    leads = await fetchLeads();
  } catch (err) {
    console.error('❌ Could not reach leads CRM:', err.message);
    console.error('   Make sure you\'re on the Tailscale network.\n');
    process.exit(1);
  }

  console.log(`Found ${leads.length} leads with emails.\n`);

  if (mode === 'preview') {
    const preview = leads.slice(0, 5);
    for (const lead of preview) {
      const email = buildEmail(lead);
      console.log('━'.repeat(60));
      console.log(`TO:      ${lead.email}`);
      console.log(`BIZ:     ${lead.businessName} (${detectBizType(lead.businessName)})`);
      console.log(`SUBJECT: ${email.subject}`);
      console.log(`BODY PREVIEW:\n${email.textBody.slice(0, 300)}...\n`);
    }
    console.log(`\nRun with --mode=csv to export all ${leads.length} leads.`);
    console.log('Run with --mode=send to send live emails.\n');

  } else if (mode === 'csv') {
    exportCsv(leads);

  } else if (mode === 'send') {
    await sendEmails(leads, limit || 0);

  } else {
    console.error(`Unknown mode: ${mode}. Use --mode=preview, --mode=csv, or --mode=send\n`);
  }
}

main().catch(console.error);

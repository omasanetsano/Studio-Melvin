import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { booking, formatNaira, payment, programme, site } from "@/content/site";

// Receives enquiries from the contact form and sends two emails:
//   1. the enquiry to Studio Melvin (ENQUIRY_TO, default site.email)
//   2. a confirmation to the enquirer, with payment details for bookings and programmes
// Mail is sent over SMTP using environment variables (see README):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM (optional), ENQUIRY_TO (optional)

export const runtime = "nodejs";

const topics: Record<string, { label: string; pay: boolean; amount?: number }> = {
  core: { label: programme.packages[0].name, pay: true, amount: programme.packages[0].price },
  video: { label: programme.packages[1].name, pay: true, amount: programme.packages[1].price },
  booking: { label: "Photography booking", pay: true },
  studio: { label: "MANHATTAN studio hire", pay: true },
  commercial: { label: "Commercial project", pay: false },
  collaboration: { label: "Brand collaboration or creative partnership", pay: false },
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const LOGO = `${site.url.includes("localhost") ? "https://studio-melvin.vercel.app" : site.url}/brand/wordmark-white.png`;

function shell(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f2ee;font-family:Helvetica,Arial,sans-serif;color:#1b1b1b">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f2ee;padding:32px 12px"><tr><td align="center">
  <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
    <tr><td style="background:#600001;padding:24px 28px"><img src="${LOGO}" alt="STUDIO MELVIN" width="200" style="display:block;border:0;width:200px;max-width:100%;height:auto"></td></tr>
    <tr><td style="padding:32px 28px 8px"><h1 style="margin:0 0 16px;font-size:24px;font-weight:600;color:#600001">${title}</h1>${body}</td></tr>
    <tr><td style="padding:24px 28px 28px;font-size:12px;color:#777;border-top:1px solid #eee">Studio Melvin · ${esc(site.location)} · <a href="mailto:${site.email}" style="color:#A40003">${site.email}</a></td></tr>
  </table></td></tr></table></body></html>`;
}

function paymentBlock(amount?: number) {
  const ready = payment.bank && payment.accountName && payment.accountNumber;
  if (!ready) {
    return `<p style="font-size:15px;line-height:1.6">Studio Melvin will reply shortly with payment details to secure your slot.</p>`;
  }
  return `<p style="font-size:15px;line-height:1.6">To book your slot, please make payment to the account below, then reply to this email with your proof of payment.</p>
  <table cellpadding="0" cellspacing="0" style="width:100%;margin:16px 0;background:#f8f5f1;border-left:3px solid #A40003">
    <tr><td style="padding:16px 18px;font-size:14px;line-height:1.9">
      ${amount ? `<b>Amount:</b> ${formatNaira(amount)}<br>` : ""}
      <b>Bank:</b> ${esc(payment.bank)}<br>
      <b>Account name:</b> ${esc(payment.accountName)}<br>
      <b>Account number:</b> ${esc(payment.accountNumber)}
    </td></tr></table>`;
}

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try { data = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clean(data.company)) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const topicId = clean(data.topic, 40);
  const topic = topics[topicId];
  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const format = clean(data.format, 40);
  const message = clean(data.message, 4000);

  if (!topic || !name || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and your phone number." }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Enquiry email is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please email " + site.email + "." }, { status: 503 });
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 465),
    secure: Number(SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const from = MAIL_FROM || `Studio Melvin <${SMTP_USER}>`;
  const first = name.split(" ")[0];

  const rows = [
    ["Enquiry", topic.label], ["Name", name], ["Email", email], ["Phone", phone],
    ...(format ? [["Preferred format", format]] : []), ...(message ? [["Message", message]] : []),
  ];
  const table = `<table cellpadding="0" cellspacing="0" style="width:100%;font-size:14px;line-height:1.6">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#777;vertical-align:top;width:130px">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`;

  const confirm = topic.pay
    ? `<p style="font-size:15px;line-height:1.6">Hi ${esc(first)},</p>
       <p style="font-size:15px;line-height:1.6">Thank you for your interest in <b>${esc(topic.label)}</b> with Studio Melvin. We have received your enquiry.</p>
       ${paymentBlock(topic.amount)}
       ${topicId === "booking" || topicId === "studio" ? `<p style="font-size:14px;line-height:1.6;color:#555">You can also pick a date online: <a href="${topicId === "studio" ? booking.studio : booking.session}" style="color:#A40003">book here</a>.</p>` : ""}
       <p style="font-size:15px;line-height:1.6">We look forward to working with you.<br>Studio Melvin</p>`
    : `<p style="font-size:15px;line-height:1.6">Hi ${esc(first)},</p>
       <p style="font-size:15px;line-height:1.6">Thank you for your interest in a <b>${esc(topic.label.toLowerCase())}</b> with Studio Melvin. We have received your enquiry and will be in touch shortly to discuss the details.</p>
       <p style="font-size:15px;line-height:1.6">Studio Melvin</p>`;

  try {
    await transport.sendMail({
      from, to: ENQUIRY_TO || site.email, replyTo: `${name} <${email}>`,
      subject: `New enquiry: ${topic.label} — ${name}`,
      html: shell("New enquiry", table),
    });
    await transport.sendMail({
      from, to: `${name} <${email}>`, replyTo: ENQUIRY_TO || site.email,
      subject: topic.pay ? `Thank you, ${first}: securing your slot with Studio Melvin` : `Thank you for your enquiry, ${first}`,
      html: shell("Thank you for your interest", confirm + `<p style="font-size:13px;color:#777;margin-top:24px">Your enquiry</p>${table}`),
    });
  } catch (err) {
    console.error("Enquiry email failed", err);
    return NextResponse.json({ error: "We couldn't send your enquiry just now. Please try again or email " + site.email + "." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

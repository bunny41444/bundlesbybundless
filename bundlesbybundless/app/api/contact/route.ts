import { NextResponse } from "next/server";
import { Resend } from "resend";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 100);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const topic = String(body.topic ?? "General").trim().slice(0, 100);
  const message = String(body.message ?? "").trim().slice(0, 3000);

  if (body.company) return NextResponse.json({ ok: true }); // honeypot: pretend success
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid email and a message." }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM || "Website contact <onboarding@resend.dev>";

  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] (dev, not emailed)", { name, email, topic, message });
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json({ ok: false, error: "The contact form isn't configured yet. Please email us instead." }, { status: 503 });
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `New enquiry: ${topic} (from ${name})`,
    html: `<p><strong>Name:</strong> ${esc(name)}<br><strong>Email:</strong> ${esc(email)}<br><strong>Topic:</strong> ${esc(topic)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
  });

  if (error) {
    console.error("[contact] resend error", error);
    return NextResponse.json({ ok: false, error: "We couldn't send that just now. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}

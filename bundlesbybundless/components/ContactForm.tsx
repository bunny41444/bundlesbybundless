"use client";

import { useState } from "react";
import { services, topicFor } from "@/lib/services";

type State = { status: "idle" | "sending" | "sent" | "error"; note?: string };

const topics = [
  "Choosing a wig",
  ...services.map((s) => topicFor(s.slug)),
  "An existing order",
  "Something else",
];

export default function ContactForm({ defaultTopic = "Choosing a wig" }: { defaultTopic?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const isQuote = defaultTopic.startsWith("Quote") || defaultTopic.startsWith("Book");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong");
      form.reset();
      setState({ status: "sent", note: json.delivered === false ? "Dev mode: the message was logged on the server but not emailed (no RESEND_API_KEY set)." : undefined });
    } catch (err) {
      setState({ status: "error", note: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  if (state.status === "sent")
    return (
      <div className="form-success" role="status">
        <h3>Thank you, your message is on its way.</h3>
        <p>We reply within one working day.</p>
        {state.note && <p className="small muted">{state.note}</p>}
        <button className="btn btn-outline" onClick={() => setState({ status: "idle" })}>Send another</button>
      </div>
    );

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="topic">What&apos;s it about?</label>
        <select id="topic" name="topic" defaultValue={defaultTopic}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={3000}
          placeholder={isQuote ? "Tell us the length, texture, colour and any dates you're working to." : undefined}
        />
      </div>
      {/* Honeypot: hidden from people, bots fill it in */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {state.status === "error" && <p className="form-error" role="alert">{state.note}</p>}
      <button className="btn" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : isQuote ? "Request my quote" : "Send message"}
      </button>
    </form>
  );
}

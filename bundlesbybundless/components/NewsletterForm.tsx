"use client";

import { useState } from "react";

// Front-end only: confirms the sign-up but doesn't store emails (no data
// collected for a fictional brand). Wire to Resend Audiences later if wanted.
export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  return done ? (
    <p className="newsletter-done" role="status">You&apos;re on the list. (Demo sign-up: no emails will be sent.)</p>
  ) : (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <input id="nl-email" type="email" required placeholder="Your email address" />
      <button className="btn" type="submit">Sign up</button>
    </form>
  );
}

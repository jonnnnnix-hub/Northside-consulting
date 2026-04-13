"use client";

import { useState } from "react";

export function LeadCaptureForm({ endpoint }: { endpoint?: string }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email) {
      setMessage("Enter an email to get the guide.");
      return;
    }

    if (!endpoint) {
      setMessage("The capture flow is wired. Add a Formspree endpoint to collect live leads.");
      setEmail("");
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email,
          source: "SMB Tech Stack Guide"
        })
      });

      if (!response.ok) {
        throw new Error("Failed");
      }

      setMessage("You’re in. Check your inbox for the guide delivery flow.");
      setEmail("");
    } catch {
      setMessage("The form could not send. Use the contact page and we’ll share the guide manually.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Work email"
        className="min-w-0 flex-1 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-white outline-none placeholder:text-blue-100/70 transition focus:border-white/40 focus:bg-white/15 focus:ring-2 focus:ring-white/10"
      />
      <button
        type="submit"
        className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
      >
        Get the Guide
      </button>
      {message ? <p className="basis-full text-sm text-blue-100">{message}</p> : null}
    </form>
  );
}

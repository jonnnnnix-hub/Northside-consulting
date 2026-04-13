"use client";

import { useState } from "react";

const defaultState = {
  name: "",
  email: "",
  company: "",
  budget: "",
  project: ""
};

export function ContactForm({ endpoint }: { endpoint?: string }) {
  const [values, setValues] = useState(defaultState);
  const [status, setStatus] = useState<"idle" | "error" | "success" | "submitting">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.name || !values.email || !values.company || !values.budget || !values.project) {
      setStatus("error");
      setMessage("Please complete every field so we can respond with a useful next step.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    if (!endpoint) {
      setStatus("success");
      setMessage("The form UI is ready. Add a Formspree endpoint in your environment to send live submissions.");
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
          ...values,
          source: "Northline Labs contact form"
        })
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setMessage("Thanks. Your request is in and we’ll follow up within 4 business hours.");
      setValues(defaultState);
    } catch {
      setStatus("error");
      setMessage("Something went wrong while sending the form. You can still email hello@northlinelabs.com directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="ambient-shell fine-border capability-card rounded-[2rem] p-6 shadow-soft">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Project intake</p>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Share enough context for us to diagnose the real issue, not just the visible symptom.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Name
          <input
            type="text"
            value={values.name}
            onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            value={values.email}
            onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Company
          <input
            type="text"
            value={values.company}
            onChange={(event) => setValues((current) => ({ ...current, company: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          Budget Range
          <select
            value={values.budget}
            onChange={(event) => setValues((current) => ({ ...current, budget: event.target.value }))}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          >
            <option value="">Select a range</option>
            <option value="$5k-$10k">$5k-$10k</option>
            <option value="$10k-$25k">$10k-$25k</option>
            <option value="$25k-$50k">$25k-$50k</option>
            <option value="$50k+">$50k+</option>
            <option value="retainer">Monthly retainer</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block space-y-2 text-sm font-medium text-slate-700">
        Project Description
        <textarea
          value={values.project}
          onChange={(event) => setValues((current) => ({ ...current, project: event.target.value }))}
          className="min-h-[170px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-500/10"
          placeholder="Tell us what is broken, what needs to improve, and what kind of timeline you are working with."
        />
      </label>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="luxe-button inline-flex justify-center rounded-2xl border border-slate-900/90 bg-[linear-gradient(180deg,#10223b_0%,#0b1728_100%)] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-blue-900 hover:bg-[linear-gradient(180deg,#14305a_0%,#0e1f36_100%)] disabled:opacity-70"
        >
          {status === "submitting" ? "Sending..." : "Book a Free Strategy Call"}
        </button>
        <p className={`text-sm ${status === "error" ? "text-red-600" : "text-slate-500"}`}>{message}</p>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onChange =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in name, email, and message.");
      return;
    }
    try {
      setSubmitting(true);
      // Simulate async submit (replace with API call or integration)
      await new Promise((r) => setTimeout(r, 900));
      console.log("Contact form submission:", form);
      alert("Thanks! Your message has been recorded. We'll get back to you shortly.");
      setForm({ name: "", email: "", company: "", message: "" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-7 space-y-5" aria-busy={submitting}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm text-[color:rgb(210_214_255_/_0.85)] mb-1.5" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            className="w-full rounded-md bg-black/30 border border-white/15 px-3 py-2 outline-none focus:border-[var(--neon-blue)]"
            type="text"
            value={form.name}
            onChange={onChange("name")}
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-[color:rgb(210_214_255_/_0.85)] mb-1.5" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="w-full rounded-md bg-black/30 border border-white/15 px-3 py-2 outline-none focus:border-[var(--neon-blue)]"
            type="email"
            value={form.email}
            onChange={onChange("email")}
            placeholder="you@company.com"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm text-[color:rgb(210_214_255_/_0.85)] mb-1.5" htmlFor="company">
          Company
        </label>
        <input
          id="company"
          className="w-full rounded-md bg-black/30 border border-white/15 px-3 py-2 outline-none focus:border-[var(--neon-blue)]"
          type="text"
          value={form.company}
          onChange={onChange("company")}
          placeholder="Company name (optional)"
        />
      </div>

      <div>
        <label className="block text-sm text-[color:rgb(210_214_255_/_0.85)] mb-1.5" htmlFor="message">
          How can we help?
        </label>
        <textarea
          id="message"
          className="w-full min-h-32 rounded-md bg-black/30 border border-white/15 px-3 py-2 outline-none focus:border-[var(--neon-blue)]"
          value={form.message}
          onChange={onChange("message")}
          placeholder="Share context: current site/app, desired outcomes, deadlines, budget range..."
          required
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary inline-flex items-center disabled:opacity-60"
          aria-disabled={submitting}
        >
          {submitting ? "Sending..." : "Send Message"}
        </button>
        <span className="text-xs text-[color:rgb(210_214_255_/_0.6)]">
          By submitting, you agree to our{" "}
          <a href="/privacy" className="text-[var(--neon-blue)] hover:text-[var(--neon-violet)]">
            Privacy Policy
          </a>
          .
        </span>
      </div>
    </form>
  );
}

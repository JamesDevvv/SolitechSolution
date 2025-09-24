import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Process - Scale | Solitech Solutions",
  description:
    "Post-launch iteration with analytics, A/B testing, feature roadmap, and growth support. Keep shipping with confidence.",
};

export default function ScaleProcess() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Scale
        </h1>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
          We iterate with data and ship improvements continuously — from conversion lifts to new
          product capabilities and integrations.
        </p>
      </section>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Analytics &amp; Insights</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>North‑star dashboards and funnel tracking</li>
              <li>Error and performance monitoring</li>
              <li>Actionable weekly/quarterly reviews</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Experiments &amp; CRO</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>A/B tests and personalization</li>
              <li>Offer, pricing, and UX experiments</li>
              <li>Learning backlog and rollout plans</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Feature Roadmap</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Impact‑based prioritization</li>
              <li>API, integrations, and automations</li>
              <li>Security reviews and compliance</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Support &amp; SLAs</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Uptime, on‑call, and incident playbooks</li>
              <li>Backups, retention, and disaster recovery</li>
              <li>Quarterly architecture reviews</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}

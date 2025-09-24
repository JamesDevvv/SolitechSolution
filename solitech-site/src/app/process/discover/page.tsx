export const metadata = {
  title: "Process — Discover | Solitech Solutions",
  description:
    "Discovery workshops, audits, and clear scope to align stakeholders and define success metrics for your project.",
};

export default function DiscoverProcess() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Discover
        </h1>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
          We align on goals, audience, constraints, and success metrics. This phase reduces risk and
          ensures every hour spent drives outcomes.
        </p>
      </section>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Workshops &amp; Interviews</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Stakeholder alignment session</li>
              <li>User and buyer persona mapping</li>
              <li>Jobs-to-be-done and value propositions</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Audits &amp; Research</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Site, analytics, and SEO baseline</li>
              <li>Tech and content inventory</li>
              <li>Competitive &amp; keyword research</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Scope &amp; Roadmap</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Requirements and acceptance criteria</li>
              <li>Milestones, timeline, and team plan</li>
              <li>Risks and assumptions log</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Success Metrics</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>North-star metrics and KPIs</li>
              <li>Analytics events &amp; dashboards</li>
              <li>Experiment backlog</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}

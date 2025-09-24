export const metadata = {
  title: "Process — Build | Solitech Solutions",
  description:
    "Engineering execution with CI, QA, accessibility, and performance. Integrations and automations delivered production‑ready.",
};

export default function BuildProcess() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Build
        </h1>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
          We ship production‑grade code with CI, quality gates, and observability. Stable releases,
          quick iterations.
        </p>
      </section>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Engineering</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Next.js App Router + TailwindCSS</li>
              <li>TypeScript + ESLint + Prettier</li>
              <li>API integrations and automations</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Quality</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Accessibility and keyboard flows</li>
              <li>Performance budgets and audits</li>
              <li>Analytics events and dashboards</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Ops &amp; CI/CD</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Branch previews and review apps</li>
              <li>Automated checks and error tracking</li>
              <li>Staging to production release plans</li>
            </ul>
          </article>
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Documentation</h2>
            <ul className="mt-3 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              <li>Runbooks and handover guides</li>
              <li>Architecture notes and decisions</li>
              <li>Support channels and SLAs</li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  );
}

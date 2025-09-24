import Link from "next/link";

export const metadata = {
  title: "SaaS Development | Solitech Solutions",
  description:
    "We design and build scalable SaaS apps powered by Next.js and APIs: analytics dashboards, project management tools, and custom API platforms.",
};

export default function SaaSService() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          SaaS Development
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          Ship secure, multi-tenant SaaS faster with a modern Next.js stack, modular architecture, and analytics built-in.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Next.js (App Router)</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Prisma/Drizzle</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Postgres/PlanetScale</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Auth (NextAuth/Clerk)</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Stripe Billing</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Telemetry &amp; Logs</span>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Analytics Dashboard SaaS</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Multi-tenant dashboards with role-based access, data ingestion pipelines, and shareable reports.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Row-level security and organizations/teams</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Charts, exports, and scheduled reports</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Usage-based billing integrations</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Project Management Tool</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Kanban boards, timelines, automations, and notifications with a scalable component system.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Real-time updates with websockets</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Integrations: Slack, email, calendar</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Granular permissions and audit logs</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Custom API‑driven Platform</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Tailored backends with REST/GraphQL, queues, and background jobs. Designed for scale and observability.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Worker processes and retry semantics</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>API keys, rate limits, and quotas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Dashboards for tenants and admins</span>
              </li>
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-primary inline-flex items-center">Start Your Project</Link>
          <Link href="/projects" className="btn-secondary inline-flex items-center">See Related Projects</Link>
        </div>
      </section>
    </div>
  );
}

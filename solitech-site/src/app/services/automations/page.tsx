import Link from "next/link";

export const metadata = {
  title: "AI Automations | Solitech Solutions",
  description:
    "Save time with smart automations for workflows, CRM, and data: lead scoring (HubSpot + AI), invoice processing (Zapier + OpenAI), and support chatbots.",
};

export default function AutomationsService() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          AI Automations
        </h1>
        <p className="mt-3 max-w-3xl text-[color:rgb(210_214_255_/_0.85)]">
          Eliminate manual busywork across sales, ops, and finance with robust automations. We design
          reliable workflows with human-in-the-loop where it matters.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">HubSpot</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Zapier/Make</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">OpenAI APIs</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Webhooks</span>
          <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Google Workspace</span>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Automated Lead Scoring</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Prioritize leads using HubSpot + AI signals. Score based on fit, intent, and behavior with CRM updates.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>AI scoring models + field writes to HubSpot</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Trigger-based workflows and alerts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Performance dashboards</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Invoice Processing Bot</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Extract, validate, and route invoices. Zapier + OpenAI for parsing with human review where needed.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>PDF/Email ingestion and entity extraction</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Validation rules and approval workflows</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Posting to accounting tools</span>
              </li>
            </ul>
          </article>

          <article className="card p-6 sm:p-7">
            <h2 className="text-xl font-semibold text-white">Customer Support Chatbot</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.82)]">
              Reduce ticket load with a knowledge-aware bot. Escalate to human with full context handoff.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[color:rgb(210_214_255_/_0.75)]">
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Docs ingestion and retrieval (vector search)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Secure auth + role-based answers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 rounded-full" style={{ background: "var(--neon-violet)" }} />
                <span>Help desk integration for escalation</span>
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

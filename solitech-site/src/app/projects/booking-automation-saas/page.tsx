import Link from "next/link";

export const metadata = {
  title: "Case Study — Booking Automation SaaS | Solitech Solutions",
  description:
    "Multi-tenant booking SaaS with calendar sync, automated reminders, and pipeline tracking. Built with Next.js, Prisma, and webhooks.",
};

export default function BookingAutomationSaaS() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <article className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <header>
          <h1
            className="text-3xl sm:text-4xl font-bold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Booking Automation SaaS
          </h1>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            A multi-tenant scheduling platform with automated reminders and a lightweight CRM to track the funnel from booking to conversion.
          </p>
        </header>

        <section className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Client</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              Startup serving service businesses (fitness, wellness, consulting) with self-serve bookings.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Timeline</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">12 weeks to v1, ongoing growth</p>
          </div>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Problem</h2>
          <p className="mt-2 text-[color:rgb(210_214_255_/_0.85)]">
            Owners struggled with no-shows and manual scheduling across different calendars. Follow-ups were inconsistent and time consuming.
          </p>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Solution</h2>
          <ul className="mt-3 space-y-2 text-[color:rgb(210_214_255_/_0.85)] text-sm">
            <li>• Multi-tenant architecture with organizations and roles</li>
            <li>• Calendar sync (Google/Microsoft) + availability rules</li>
            <li>• Automated reminders (SMS/email) with templates</li>
            <li>• Funnel dashboard: lead → booked → completed → converted</li>
            <li>• Webhook framework for integrations and events</li>
          </ul>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Next.js (App Router)",
              "TypeScript",
              "Prisma + Postgres",
              "NextAuth/Clerk",
              "Stripe billing",
              "Webhooks/Queues",
              "Telemetry &amp; audits",
            ].map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-[color:rgb(210_214_255_/_0.85)]"
                dangerouslySetInnerHTML={{ __html: t }}
              />
            ))}
          </div>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Results</h2>
          <ul className="mt-3 space-y-2 text-[color:rgb(210_214_255_/_0.85)] text-sm">
            <li>• No-show rate dropped by 24% within 2 months</li>
            <li>• Teams reclaimed ~15 hours/month from manual reminders</li>
            <li>• MRR growth with tiered plans and add-ons</li>
          </ul>
        </section>

        <footer className="mt-10 flex flex-wrap gap-4">
          <Link href="/projects" className="btn-secondary inline-flex items-center">
            Back to Projects
          </Link>
          <Link href="/contact" className="btn-primary inline-flex items-center">
            Start Your Project
          </Link>
        </footer>
      </article>
    </div>
  );
}

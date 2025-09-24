import Link from "next/link";

export const metadata = {
  title: "Case Study — Smart Inventory Tracker | Solitech Solutions",
  description:
    "AI-powered stock monitoring with demand forecasting, low-stock alerts, and supplier sync using Next.js + serverless APIs.",
};

export default function SmartInventoryTracker() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <article className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <header>
          <h1
            className="text-3xl sm:text-4xl font-bold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Smart Inventory Tracker
          </h1>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            Real-time inventory visibility across locations with AI demand forecasting and
            automated supplier coordination.
          </p>
        </header>

        <section className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Client</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              Mid-size retail brand with 40+ store locations and an e‑commerce channel.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Timeline</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">10 weeks to MVP, 4 weeks of iteration</p>
          </div>
        </section>

        <section className="mt-8 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Problem</h2>
          <p className="mt-2 text-[color:rgb(210_214_255_/_0.85)]">
            Teams lacked real-time visibility into stock levels across locations. Manual
            spreadsheets led to frequent stockouts, over-ordering, and slow replenishment cycles.
          </p>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Solution</h2>
          <ul className="mt-3 space-y-2 text-[color:rgb(210_214_255_/_0.85)] text-sm">
            <li>• Unified inventory API with nightly reconciliation and delta updates</li>
            <li>• AI demand forecasting by SKU/location using seasonal patterns</li>
            <li>• Low-stock alerting with bundled purchase recommendations</li>
            <li>• Supplier sync with lead-time awareness and auto-generated POs</li>
            <li>• Role-based dashboards for store managers and central ops</li>
          </ul>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Next.js (App Router)",
              "TypeScript",
              "Serverless APIs",
              "Postgres",
              "Redis cache",
              "Background jobs/queues",
              "Telemetry &amp; dashboards",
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
            <li>• Reduced stockouts by 38% within 8 weeks</li>
            <li>• 12 hours/week saved in manual reconciliations</li>
            <li>• Increased sell-through and fewer end-of-season write-offs</li>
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

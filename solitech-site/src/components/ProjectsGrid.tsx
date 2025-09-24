import Link from "next/link";

type CaseItem = {
  slug: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
};

const cases: CaseItem[] = [
  {
    slug: "smart-inventory-tracker",
    title: "Smart Inventory Tracker",
    problem:
      "Retail teams lacked real-time visibility into stock levels across locations, causing stockouts and over-ordering.",
    solution:
      "AI-powered monitoring with demand forecasting, low-stock alerts, and supplier sync using Next.js + serverless APIs.",
    result:
      "Reduced stockouts by 38% and improved ordering accuracy, saving ~12 hours/week in manual reconciliations.",
  },
  {
    slug: "booking-automation-saas",
    title: "Booking Automation SaaS",
    problem:
      "Service businesses spent too much time on scheduling, reminders, and follow-ups across multiple channels.",
    solution:
      "Multi-tenant SaaS with calendar sync, automated reminders, and pipeline tracking. Built with Next.js, Prisma, and webhooks.",
    result:
      "No-show rate dropped by 24% while staff reclaimed ~15 hours/month. MRR grew with tiered plans.",
  },
  {
    slug: "custom-ecommerce-ai",
    title: "Custom E‑commerce with AI",
    problem:
      "Generic on-site experiences led to low conversion and poor product discovery.",
    solution:
      "Headless storefront on Shopify with AI recommendations and custom checkout UX. Edge caching and analytics.",
    result:
      "Checkout conversion improved by 17% and AOV increased by 11% within 6 weeks.",
  },
];

export default function ProjectsGrid() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h2
            className="text-2xl sm:text-3xl font-semibold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Projects &amp; Case Studies
          </h2>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            Real outcomes from real builds — from AI-driven operations to premium web experiences.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <article key={c.slug} className="card p-6 sm:p-7 flex flex-col">
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {c.title}
              </h3>
              <div className="mt-3 text-sm">
                <p className="text-[color:rgb(210_214_255_/_0.75)]">
                  <span className="font-semibold text-white">Problem:</span> {c.problem}
                </p>
                <p className="mt-2 text-[color:rgb(210_214_255_/_0.75)]">
                  <span className="font-semibold text-white">Solution:</span> {c.solution}
                </p>
                <p className="mt-2 text-[color:rgb(210_214_255_/_0.75)]">
                  <span className="font-semibold text-white">Result:</span> {c.result}
                </p>
              </div>
              <div className="mt-6">
                <Link href={`/projects/${c.slug}`} className="btn-secondary inline-flex items-center">
                  Read Full Case Study
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/projects" className="text-[var(--neon-blue)] hover:text-[var(--neon-violet)] transition-colors">
            View all projects →
          </Link>
        </div>
      </div>
    </section>
  );
}

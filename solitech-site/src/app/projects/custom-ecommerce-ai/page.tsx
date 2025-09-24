import Link from "next/link";

export const metadata = {
  title: "Case Study — Custom E‑commerce with AI | Solitech Solutions",
  description:
    "Headless Shopify storefront with AI recommendations and custom checkout UX. Faster discovery, higher conversion.",
};

export default function CustomEcommerceAI() {
  return (
    <div className="relative">
      <div className="ai-grid" aria-hidden />
      <article className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <header>
          <h1
            className="text-3xl sm:text-4xl font-bold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Custom E‑commerce with AI
          </h1>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            A headless storefront that personalizes product discovery and optimizes checkout flow for improved revenue.
          </p>
        </header>

        <section className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Client</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">
              DTC brand with 300+ SKUs and seasonal drops across multiple categories.
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-white">Timeline</h2>
            <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">8 weeks to launch, 2 sprints for optimization</p>
          </div>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Problem</h2>
          <p className="mt-2 text-[color:rgb(210_214_255_/_0.85)]">
            Low conversion and poor product discovery due to limited filtering, generic recommendations, and a clunky checkout UX.
          </p>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Solution</h2>
          <ul className="mt-3 space-y-2 text-[color:rgb(210_214_255_/_0.85)] text-sm">
            <li>• Headless Shopify storefront on Next.js for speed and flexibility</li>
            <li>• AI recommendations and search with embeddings for semantic relevance</li>
            <li>• Custom checkout UI with upsells, bundles, and trust indicators</li>
            <li>• Edge caching and image optimization for global audiences</li>
            <li>• Analytics dashboards for merchandising and funnel insights</li>
          </ul>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Next.js (App Router)",
              "TypeScript",
              "Shopify (Storefront API)",
              "Edge caching",
              "AI recommendations",
              "Analytics + dashboards",
            ].map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-[color:rgb(210_214_255_/_0.85)]"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-6 card p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-white">Results</h2>
          <ul className="mt-3 space-y-2 text-[color:rgb(210_214_255_/_0.85)] text-sm">
            <li>• Checkout conversion improved by 17% within 6 weeks</li>
            <li>• Average order value up by 11% with bundles/upsells</li>
            <li>• Improved product discovery and lower bounce on PLPs</li>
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

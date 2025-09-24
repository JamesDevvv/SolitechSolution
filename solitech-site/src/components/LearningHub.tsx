import Link from "next/link";

type Article = {
  slug: string;
  title: string;
  excerpt: string;
};

const articles: Article[] = [
  {
    slug: "ai-automations-save-time",
    title: "Why AI Automations Save Businesses 30+ Hours Weekly",
    excerpt:
      "From lead scoring to invoice processing, see how automation compounds time savings and reduces errors.",
  },
  {
    slug: "nextjs-vs-traditional",
    title: "Next.js vs Traditional Websites — Which is Better?",
    excerpt:
      "Explore performance, SEO, and developer velocity differences to decide what fits your roadmap.",
  },
  {
    slug: "saas-recurring-revenue",
    title: "How SaaS Can Unlock Recurring Revenue Models",
    excerpt:
      "Turn services into productized revenue with multi-tenant architectures, usage-based pricing, and more.",
  },
];

export default function LearningHub() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h2
            className="text-2xl sm:text-3xl font-semibold neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Learning Hub
          </h2>
          <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)]">
            Insights on AI, web engineering, and SaaS strategy for modern teams.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article key={a.slug} className="card p-6 sm:p-7 flex flex-col">
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {a.title}
              </h3>
              <p className="mt-2 text-sm text-[color:rgb(210_214_255_/_0.8)]">{a.excerpt}</p>
              <div className="mt-6">
                <Link href={`/learn/${a.slug}`} className="btn-secondary inline-flex items-center">
                  Read Article
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/learn" className="text-[var(--neon-blue)] hover:text-[var(--neon-violet)] transition-colors">
            Explore more insights →
          </Link>
        </div>
      </div>
    </section>
  );
}

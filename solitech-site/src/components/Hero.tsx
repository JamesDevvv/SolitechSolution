import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background layer */}
      <div className="ai-grid" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="max-w-3xl">
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight neon-text"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            Powering Businesses with AI and SaaS Innovation
          </h1>
          <p className="mt-5 text-[color:rgb(210_214_255_/_0.85)] text-lg sm:text-xl max-w-2xl">
            We build custom websites, automate workflows, and create SaaS platforms designed for growth.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-primary inline-flex items-center justify-center">
              Schedule a Call
            </Link>
            <Link
              href="/services"
              className="btn-secondary inline-flex items-center justify-center"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Decorative gradient orbs */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30"
             style={{ background: "radial-gradient(circle at center, var(--neon-violet), transparent 60%)" }} />
        <div className="pointer-events-none absolute top-32 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30"
             style={{ background: "radial-gradient(circle at center, var(--neon-blue), transparent 60%)" }} />
      </div>
    </section>
  );
}

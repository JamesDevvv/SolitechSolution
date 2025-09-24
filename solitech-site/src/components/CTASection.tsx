import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold neon-text"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          Ready to build the future of your business?
        </h2>
        <p className="mt-3 text-[color:rgb(210_214_255_/_0.85)] max-w-3xl mx-auto">
          Partner with a team that blends premium UI with reliable engineering and AI-driven automation.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-primary inline-flex items-center justify-center">
            Schedule a Call
          </Link>
          <Link href="/contact" className="btn-secondary inline-flex items-center justify-center">
            Let’s Talk
          </Link>
        </div>
      </div>
    </section>
  );
}

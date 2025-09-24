import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-[color:rgb(210_214_255_/_0.7)]">
            © 2025 Solitech Solutions. All rights reserved.
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link href="/services" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-blue)] transition-colors">
              Services
            </Link>
            <Link href="/process" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-violet)] transition-colors">
              Process
            </Link>
            <Link href="/projects" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-blue)] transition-colors">
              Projects
            </Link>
            <Link href="/learn" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-violet)] transition-colors">
              Learn
            </Link>
            <Link href="/contact" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-blue)] transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="text-[color:rgb(210_214_255_/_0.8)] hover:text-[var(--neon-violet)] transition-colors">
              Privacy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

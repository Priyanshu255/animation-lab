export function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-[#0e100f]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left: Branding */}
          <div>
            <p className="text-sm font-medium text-white">
              Animation Experiments
            </p>
            <p className="mt-1 text-sm text-white/60">
              Interactive animation experiments by{" "}
              <span className="text-[#abff84]">Priyanshu Pandit</span>
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex gap-6">
            <a
              href="https://priyanshupandit.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition hover:text-[#0ae448]"
            >
              Portfolio
            </a>
            <a
              href="https://github.com/Priyanshu255"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition hover:text-[#0ae448]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshupandit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/60 transition hover:text-[#0ae448]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-white/40 md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} Priyanshu Pandit</span>
          <span>Built with React • Tailwind • Motion-first mindset</span>
        </div>
      </div>
    </footer>
  );
}

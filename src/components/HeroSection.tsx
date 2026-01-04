export function HeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pt-32 pb-20">
      <div className="max-w-3xl my-12.5">
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
          Interactive Animation Experiments
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-white/70">
          A curated collection of motion experiments exploring interaction,
          performance, and visual feedback on the web.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#abff84]">
            HTML & CSS
          </span>
          <span className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#abff84]">
            JavaScript
          </span>
          <span className="rounded-full border border-[#0ae448]/30 px-4 py-1.5 text-sm text-[#abff84]">
            React
          </span>
          <span className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#abff84]">
            Motion Libraries
          </span>
        </div>
      </div>
    </section>
  );
}

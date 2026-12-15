const SERVICES = [
  {
    title: "Strength Training",
    text: "Build muscle, improve strength and develop your physical performance.",
    icon: (
      <>
        <path d="M6.5 6.5v11M17.5 6.5v11" />
        <path d="M3.5 9v6M20.5 9v6" />
        <path d="M6.5 12h11" />
      </>
    ),
  },
  {
    title: "Cardio Training",
    text: "Improve endurance, stamina and overall cardiovascular fitness.",
    icon: (
      <>
        <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.65-7 10-7 10z" />
        <path d="M5 12h4l1.5-3 3 6L15 12h4" />
      </>
    ),
  },
  {
    title: "Personal Training",
    text: "Get personalized fitness guidance and structured workout programs.",
    icon: (
      <>
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M5 20c0-3.9 3.1-6 7-6s7 2.1 7 6" />
        <path d="m9.5 17.5 1.7 1.7 3.3-3.4" />
      </>
    ),
  },
  {
    title: "Functional Fitness",
    text: "Improve mobility, flexibility, balance and everyday movement.",
    icon: (
      <>
        <circle cx="12" cy="4.5" r="2" />
        <path d="M12 7v6" />
        <path d="M5 9.5 12 8l7 1.5" />
        <path d="m12 13-3.5 7M12 13l3.5 7" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="programs" className="bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Every rep has a purpose.
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Train your <span className="text-lime">way</span>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-steel bg-charcoal p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/60 hover:shadow-[0_18px_40px_-18px_rgba(198,241,53,0.35)]"
            >
              {/* top accent line */}
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />

              <div className="mb-8 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-md border border-steel bg-ink/60 text-lime transition-colors duration-300 group-hover:border-lime/60">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </svg>
                </div>
                <span className="font-display text-3xl font-bold text-steel transition-colors duration-300 group-hover:text-lime/70">
                  0{i + 1}
                </span>
              </div>

              <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-wide text-bone">
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ash">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
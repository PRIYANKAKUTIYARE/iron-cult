// Read-only preview. Add thumbnails at public/images/blog/
// Links point to the #blog placeholder until real article pages/content exist.
const ARTICLES = [
  {
    title: "5 Essential Exercises for Building Strength",
    category: "Strength Training",
    text: "Discover fundamental exercises that help build strength and improve overall performance.",
    image: "/images/blog/essential-exercises.jpg",
    href: "#blog",
  },
  {
    title: "Why Consistency Matters More Than Intensity",
    category: "Fitness Tips",
    text: "Learn how building sustainable workout habits can improve your long-term fitness journey.",
    image: "/images/blog/consistency.jpg",
    href: "#blog",
  },
  {
    title: "Cardio vs Strength Training",
    category: "Workout Guide",
    text: "Understand the benefits of both training styles and how to balance them.",
    image: "/images/blog/cardio-vs-strength.jpg",
    href: "#blog",
  },
];

const ALL_ARTICLES_HREF = "#blog"; // ✏️ point to your blog page/section later

export default function Blog() {
  return (
    <section id="blog" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
              <span className="h-px w-8 bg-lime sm:w-12" />
              Fitness knowledge
            </p>
            <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
              Know more. <span className="text-lime">Train smarter.</span>
            </h2>
          </div>

          <a
            href={ALL_ARTICLES_HREF}
            className="hidden items-center justify-center rounded-md border border-bone px-8 py-4 text-sm font-semibold uppercase tracking-widest text-bone transition-all duration-300 hover:scale-105 hover:bg-bone/10 lg:inline-flex"
          >
            Explore All Articles
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a, i) => (
            <article
              key={a.title}
              className={`group flex flex-col overflow-hidden rounded-lg border border-steel bg-charcoal transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/60 hover:shadow-[0_18px_40px_-18px_rgba(198,241,53,0.35)] ${
                i === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#2a3036_0%,#111315_75%)]"
                />
                <img
                  src={a.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded bg-ink/80 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-lime backdrop-blur-sm">
                  {a.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-wide text-bone">
                  {a.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ash">{a.text}</p>

                <a
                  href={a.href}
                  className="mt-6 inline-flex items-center gap-2 self-start text-sm font-bold uppercase tracking-widest text-lime"
                >
                  Read more
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <a
          href={ALL_ARTICLES_HREF}
          className="mt-10 inline-flex w-full items-center justify-center rounded-md border border-bone px-8 py-4 text-sm font-semibold uppercase tracking-widest text-bone transition-all duration-300 hover:bg-bone/10 sm:w-auto lg:hidden"
        >
          Explore All Articles
        </a>
      </div>
    </section>
  );
}
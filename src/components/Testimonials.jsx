// Illustrative sample testimonials for design purposes only.
// They are NOT verified customer reviews. Replace with real, consented reviews before launch.
const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    member: "Strength Training",
    quote: (
      <>
        IRON CULT completely changed my approach to fitness. The{" "}
        <em className="not-italic text-lime">equipment, environment and training atmosphere</em>{" "}
        are excellent.
      </>
    ),
  },
  {
    name: "Ananya Mehta",
    member: "Personal Training",
    quote: (
      <>
        The trainers are <em className="not-italic text-lime">supportive and professional</em>.
        I&rsquo;ve become <em className="not-italic text-lime">more consistent and confident</em>{" "}
        with my workouts.
      </>
    ),
  },
  {
    name: "Arjun Verma",
    member: "Functional Fitness",
    quote: (
      <>
        The atmosphere <em className="not-italic text-lime">motivates me to push my limits</em>{" "}
        every single day. One of the best gym experiences.
      </>
    ),
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

function Stars() {
  return (
    <div className="flex gap-1 text-lime" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Our community speaks for itself.
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Real people. <span className="text-lime">Real results.</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={`group relative flex flex-col overflow-hidden rounded-lg border border-steel bg-charcoal p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/60 hover:shadow-[0_18px_40px_-18px_rgba(198,241,53,0.35)] ${
                i === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />

              <div className="mb-6 flex items-center justify-between">
                <Stars />
                <span aria-hidden className="font-display text-6xl font-black leading-none text-steel transition-colors duration-300 group-hover:text-lime/50">
                  &ldquo;
                </span>
              </div>

              <blockquote className="flex-1 text-[1.05rem] leading-relaxed text-bone/90">
                {t.quote}
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-steel pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime/50 bg-ink font-display text-lg font-bold tracking-wide text-lime">
                  {initials(t.name)}
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold uppercase tracking-wide text-bone">
                    {t.name}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ash">
                    Member &middot; {t.member}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-xs text-ash">
          Sample testimonials shown for design purposes only. They are not verified customer reviews.
        </p>
      </div>
    </section>
  );
}
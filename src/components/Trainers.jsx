// Sample profiles for design purposes.
// Add photos at: public/images/trainers/alex-morgan.jpg, james-carter.jpg, sophia-williams.jpg
const TRAINERS = [
  {
    name: "Alex Morgan",
    role: "Strength & Conditioning",
    experience: "8+ Years",
    text: "Helping members develop strength, consistency and performance.",
    image: "/images/trainers/alex-morgan.jpg",
  },
  {
    name: "James Carter",
    role: "Personal Training",
    experience: "6+ Years",
    text: "Focused on personalized fitness programs and sustainable results.",
    image: "/images/trainers/james-carter.jpg",
  },
  {
    name: "Sophia Williams",
    role: "Functional Fitness",
    experience: "5+ Years",
    text: "Helping members improve mobility, endurance and overall fitness.",
    image: "/images/trainers/sophia-williams.jpg",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default function Trainers() {
  return (
    <section id="trainers" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Meet our trainers
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Train with the <span className="text-lime">best.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRAINERS.map((t) => (
            <article
              key={t.name}
              className="group overflow-hidden rounded-lg border border-steel bg-charcoal transition-all duration-300 hover:-translate-y-1.5 hover:border-lime/60 hover:shadow-[0_18px_40px_-18px_rgba(198,241,53,0.35)]"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                {/* Fallback if photo is missing */}
                <div
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_30%,#2a3036_0%,#111315_75%)] font-display text-8xl font-black text-steel"
                >
                  {initials(t.name)}
                </div>
                <img
                  src={t.image}
                  alt={`${t.name}, ${t.role} trainer`}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded bg-ink/80 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-lime backdrop-blur-sm">
                  {t.experience}
                </span>
              </div>

              {/* Info */}
              <div className="relative p-6">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
                <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-bone">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-lime">
                  {t.role}
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ash">{t.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
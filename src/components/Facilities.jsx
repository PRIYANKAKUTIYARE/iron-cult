// Add photos at the paths below inside public/images/facilities/
const FACILITIES = [
  { label: "Modern Strength Training Zone", image: "/images/facilities/strength-zone.jpg", span: true },
  { label: "Advanced Cardio Equipment", image: "/images/facilities/cardio.jpg" },
  { label: "Dedicated Functional Training Area", image: "/images/facilities/functional.jpg" },
  { label: "Free Weights & Dumbbells", image: "/images/facilities/free-weights.jpg", span: true },
  { label: "Spacious Workout Floor", image: "/images/facilities/workout-floor.jpg" },
  { label: "Locker Rooms & Changing Facilities", image: "/images/facilities/locker-rooms.jpg", span: true },
];

export default function Facilities() {
  return (
    <section id="facilities" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Premium spaces
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Our <span className="text-lime">facilities</span>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <figure
              key={f.label}
              className={`group relative h-64 overflow-hidden rounded-lg border border-steel bg-charcoal transition-colors duration-300 hover:border-lime/60 sm:h-72 lg:h-80 ${
                f.span ? "lg:col-span-2" : ""
              }`}
            >
              {/* Fallback if photo is missing */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#2a3036_0%,#202428_70%)]"
              />
              <img
                src={f.image}
                alt={f.label}
                loading="lazy"
                decoding="async"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/10 transition-colors duration-300 group-hover:from-ink/80" />

              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-lime">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-wide text-bone sm:text-[1.7rem]">
                    {f.label}
                  </h3>
                </div>
                <span className="h-0.5 w-8 shrink-0 bg-lime transition-all duration-300 group-hover:w-14" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

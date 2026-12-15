const HIGHLIGHTS = [
  { label: "24/7 Fitness Access", icon: "clock" },
  { label: "Expert Trainers", icon: "user" },
  { label: "Premium Equipment", icon: "bolt" },
];

function Icon({ name }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "clock")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  if (name === "user")
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Fallback gradient (visible if image is missing) */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,#2a3036_0%,#111315_65%)]"
      />

      {/* Background image: public/images/hero-gym.jpg */}
      <img
        src="/images/hero-gym.jpg"
        alt=""
        fetchPriority="high"
        decoding="async"
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="absolute inset-0 h-full w-full animate-fade-in object-cover object-[65%_center]"
      />

      {/* Overlays */}
      <div aria-hidden className="absolute inset-0 bg-ink/45" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10 md:via-ink/60"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-10 pt-32 sm:px-8 lg:pt-28">
        <div className="max-w-3xl">
          <p
            style={delay(100)}
            className="mb-5 flex animate-fade-up items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm"
          >
            <span className="h-px w-8 bg-lime sm:w-12" />
            No Excuses. Just Results.
          </p>

          <h1
            style={delay(250)}
            className="animate-fade-up font-display text-[3.6rem] font-black uppercase leading-[0.92] tracking-tight text-bone sm:text-8xl lg:text-[8.5rem]"
          >
            Build your
            <br />
            <span className="text-lime">Stronger</span>
            <br />
            self.
          </h1>

          <p
            style={delay(450)}
            className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ash sm:text-lg"
          >
            Push your limits. Challenge your strength. Transform your lifestyle.
            Your journey towards a stronger you starts here.
          </p>

          <div
            style={delay(600)}
            className="mt-9 flex animate-fade-up flex-col gap-4 sm:flex-row"
          >
            <a
              href="#facilities"
              className="inline-flex items-center justify-center rounded-md bg-lime px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink transition-all duration-300 hover:scale-105 hover:shadow-[0_0_32px_-4px_rgba(198,241,53,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
            >
              Explore Our Gym
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center rounded-md border border-bone bg-transparent px-8 py-4 text-sm font-semibold uppercase tracking-widest text-bone transition-all duration-300 hover:scale-105 hover:bg-bone/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone"
            >
              Discover Programs
            </a>
          </div>
        </div>
      </div>

      {/* Highlights + scroll indicator */}
      <div
        style={delay(800)}
        className="relative z-10 animate-fade-up border-t border-steel bg-ink/60 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
          <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6 lg:max-w-4xl">
            {HIGHLIGHTS.map((h) => (
              <li
                key={h.label}
                className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-bone sm:text-[0.8rem]"
              >
                <span className="text-lime">
                  <Icon name={h.icon} />
                </span>
                {h.label}
              </li>
            ))}
          </ul>

          <a
            href="#programs"
            aria-label="Scroll down"
            className="hidden items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-ash transition-colors hover:text-bone md:flex"
          >
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-steel">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-lime" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
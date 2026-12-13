// ✏️ EDIT THESE PLACEHOLDERS with your real details
const DETAILS = [
  {
    label: "Address",
    value: "[Gym Street Address, City, State / Postal Code]",
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    label: "Phone",
    value: "[+00 0000 000 000]",
    icon: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    ),
  },
  {
    label: "Email",
    value: "[info@yourdomain.com]",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Opening Hours",
    value: "[Day – Day: 00:00 – 00:00]",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

// ✏️ Replace with your gym's Google Maps link
const DIRECTIONS_URL = "https://www.google.com/maps";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-steel bg-ink py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl lg:mb-16">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime sm:text-sm">
            <span className="h-px w-8 bg-lime sm:w-12" />
            Contact &amp; location
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-bone sm:text-6xl lg:text-7xl">
            Find <span className="text-lime">us</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Details */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {DETAILS.map((d) => (
              <div
                key={d.label}
                className="group flex items-start gap-4 rounded-lg border border-steel bg-charcoal p-5 transition-colors duration-300 hover:border-lime/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-steel bg-ink/60 text-lime">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {d.icon}
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ash">
                    {d.label}
                  </p>
                  <p className="mt-1 text-base text-bone">{d.value}</p>
                </div>
              </div>
            ))}

            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-3 rounded-md bg-lime px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink transition-all duration-300 hover:scale-105 hover:shadow-[0_0_32px_-4px_rgba(198,241,53,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
            >
              Get Directions
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          {/* Map placeholder */}
          <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-steel bg-charcoal lg:col-span-3 lg:min-h-full">
            {/*
              ✏️ To use a real map, delete the placeholder div below and paste in:

              <iframe
                title="IRON CULT location"
                src="YOUR_GOOGLE_MAPS_EMBED_URL"
                className="absolute inset-0 h-full w-full border-0 grayscale invert-[0.9] contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(#343a3e33_1px,transparent_1px),linear-gradient(90deg,#343a3e33_1px,transparent_1px)] bg-[size:40px_40px] p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-lime/50 bg-ink/70 text-lime">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </div>
              <p className="font-display text-2xl font-bold uppercase tracking-wider text-bone">
                Google Maps embed placeholder
              </p>
              <p className="max-w-xs text-sm text-ash">
                Replace this block with your Google Maps embed iframe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
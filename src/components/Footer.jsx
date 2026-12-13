import { NAV_LINKS } from "../data/navLinks";

// ✏️ Add your real profile URLs. Icons stay inert (not links) while the url is empty.
const SOCIALS = [
  {
    label: "Instagram",
    url: "",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Facebook",
    url: "",
    icon: <path d="M14 8.5h2.5V4.5H14a3.5 3.5 0 0 0-3.5 3.5v2.5H8v4h2.5v6h4v-6h2.3l.7-4h-3v-2a.5.5 0 0 1 .5-.5z" />,
  },
  {
    label: "YouTube",
    url: "",
    icon: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5z" />
      </>
    ),
  },
  {
    label: "X",
    url: "",
    icon: <path d="M4.5 4.5 19.5 19.5M19.5 4.5l-15 15" />,
  },
];

// ✏️ Placeholders, same as the Contact section
const CONTACT = [
  "[Gym Street Address, City, State / Postal Code]",
  "[+00 0000 000 000]",
  "[info@yourdomain.com]",
  "[Day – Day: 00:00 – 00:00]",
];

export default function Footer() {
  const socialClass =
    "flex h-11 w-11 items-center justify-center rounded-md border border-steel text-ash transition-colors duration-300";

  const svg = (icon) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icon}
    </svg>
  );

  return (
    <footer className="border-t border-steel bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Brand */}
        <div className="lg:col-span-5">
          <a
            href="#home"
            className="font-display text-3xl font-extrabold uppercase tracking-[0.08em] text-bone"
            aria-label="Iron Cult — back to top"
          >
            Iron<span className="text-lime"> Cult</span>
          </a>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ash">
            A premium fitness club built for people who show up. Expert trainers, serious equipment
            and an atmosphere that keeps you moving. No excuses. Just results.
          </p>

          <div className="mt-8 flex gap-3">
            {SOCIALS.map((s) =>
              s.url ? (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`${socialClass} hover:border-lime/60 hover:text-lime`}
                >
                  {svg(s.icon)}
                </a>
              ) : (
                <span key={s.label} title={`${s.label} (add link)`} aria-label={`${s.label} placeholder`} className={socialClass}>
                  {svg(s.icon)}
                </span>
              )
            )}
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer" className="lg:col-span-3">
          <h3 className="font-display text-xl font-extrabold uppercase tracking-[0.12em] text-bone">
            Quick links
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-sm uppercase tracking-widest text-ash transition-colors duration-300 hover:text-lime"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-4">
          <h3 className="font-display text-xl font-extrabold uppercase tracking-[0.12em] text-bone">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ash">
            {CONTACT.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-steel">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-ash sm:px-8 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} IRON CULT. All rights reserved.</p>
          <a href="#home" className="font-semibold uppercase tracking-[0.2em] transition-colors hover:text-lime">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
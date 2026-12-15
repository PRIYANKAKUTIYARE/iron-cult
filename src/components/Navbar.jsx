import { useEffect, useState } from "react";
import { NAV_LINKS, JOIN_HREF, OBSERVED_IDS } from "../data/navLinks";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Background effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    OBSERVED_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape / desktop resize
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href) => active === href.slice(1);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        solid
          ? "border-steel bg-ink/85 backdrop-blur-md"
          : "border-transparent bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-bone sm:text-[1.7rem]"
          aria-label="Iron Cult — home"
        >
          Iron<span className="text-lime"> Cult</span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-current={isActive(l.href) ? "true" : undefined}
                className={`group relative text-sm font-medium uppercase tracking-widest transition-colors ${
                  isActive(l.href) ? "text-bone" : "text-bone/70 hover:text-bone"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-lime transition-all duration-300 ${
                    isActive(l.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
          <li>
            <a
              href={JOIN_HREF}
              className="rounded-md bg-lime px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-ink transition-transform duration-300 hover:scale-105"
            >
              Join Us
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-md border border-steel lg:hidden"
        >
          <span className={`h-0.5 w-5 bg-bone transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-bone transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-bone transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden bg-ink/95 transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="flex max-h-[calc(100svh-72px)] flex-col overflow-y-auto px-5 pb-6 pt-2 sm:px-8">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="border-b border-steel">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? "true" : undefined}
                  className={`flex items-center justify-between py-4 text-sm font-medium uppercase tracking-widest ${
                    isActive(l.href) ? "text-lime" : "text-bone/90"
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && <span className="h-1.5 w-1.5 rounded-full bg-lime" />}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={JOIN_HREF}
                onClick={() => setOpen(false)}
                className="block rounded-md bg-lime py-4 text-center text-sm font-bold uppercase tracking-widest text-ink"
              >
                Join Us
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
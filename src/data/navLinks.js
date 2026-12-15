// Single source of truth for navigation.
// "About" and "Membership" have no dedicated sections yet, so they point to the closest
// existing ones. Change the hrefs here when you add those sections.
export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#trainers" },
  { label: "Facilities", href: "#facilities" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

// Read-only site: "Join Us" leads to contact details, not a signup.
export const JOIN_HREF = "#contact";

// Sections watched for the active-link highlight (blog has no nav link).
export const OBSERVED_IDS = [...NAV_LINKS.map((l) => l.href.slice(1)), "blog"];
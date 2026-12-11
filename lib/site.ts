/**
 * Site-wide settings. TODO: replace every placeholder with PDN's real details.
 */
export const site = {
  name: "Pishon Digital Network",
  short: "PDN",
  /**
   * Public address for canonical links, sitemap and share cards (server-side only).
   * NEXT_PUBLIC_SITE_URL can override it. Otherwise every production build (previews too)
   * points at the real domain, so search engines only ever see www.pdnplus.com; local dev uses localhost.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.NODE_ENV === "production" ? "https://www.pdnplus.com" : "http://localhost:3007")
  ).replace(/\/$/, ""),
  email: "adminteampdn@gmail.com",
  phoneDisplay: "+234 810 593 1000",
  phoneHref: "tel:+2348105931000",
  whatsappDisplay: "+234 810 593 1000",
  whatsappHref: "https://wa.me/2348105931000",
  hours: "Mon–Fri, 9am–5pm",
  socials: [
    { label: "Instagram", href: "#" }, // TODO
    { label: "LinkedIn", href: "#" }, // TODO
    { label: "X", href: "#" }, // TODO
  ],
};

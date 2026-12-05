/**
 * Site-wide settings. TODO: replace every placeholder with PDN's real details.
 */
export const site = {
  name: "Pishon Digital Network",
  short: "PDN",
  /**
   * Public address for canonical links, sitemap and share cards (server-side only).
   * 1. NEXT_PUBLIC_SITE_URL, once the real domain (pishondigitalnetwork.com) is bought and connected
   * 2. otherwise Vercel's own production address (set automatically on Vercel)
   * 3. otherwise local development
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3007")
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

/**
 * Site-wide settings. TODO: replace every placeholder with PDN's real details.
 */
export const site = {
  name: "Pishon Digital Network",
  short: "PDN",
  /** Public address used for canonical links, sitemap and share cards. Set NEXT_PUBLIC_SITE_URL in hosting. */
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://pishondigital.com").replace(/\/$/, ""),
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

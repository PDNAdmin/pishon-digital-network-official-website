import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy: what the browser may load and run on our pages.
 * - everything comes from our own domain (no third-party scripts)
 * - 'unsafe-inline' scripts: needed by Next.js's own inline bootstrap
 * - 'unsafe-eval' only in development (hot reload)
 * - frame-ancestors 'none': nobody can load our site inside a hidden frame (clickjacking / phishing)
 * - form-action 'self': forms can only submit to us
 * Google Analytics domains are added only when NEXT_PUBLIC_GA_ID is set.
 * When adding other tools (Meta Pixel, Cal.com), add their domains here.
 */
const ga = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "");
const GA_SCRIPT = ga ? " https://www.googletagmanager.com" : "";
const GA_CONNECT = ga ? " https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" : "";
const GA_IMG = ga ? " https://*.google-analytics.com https://www.googletagmanager.com" : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${GA_SCRIPT}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${GA_IMG}`,
  "font-src 'self' data:",
  `connect-src 'self'${GA_CONNECT}`,
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" }, // older browsers' version of frame-ancestors
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HTTPS only, for 2 years (browsers ignore this on plain-http localhost)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false, // don't advertise the framework
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

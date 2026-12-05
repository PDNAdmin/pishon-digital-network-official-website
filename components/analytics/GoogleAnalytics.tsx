import Script from "next/script";

/**
 * Google Analytics 4 (gtag.js), loaded once the page is idle (lazyOnload): the ~180KB tag
 * never competes with the page itself. Page views are still recorded.
 * Off unless NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) is set, so local/dev and preview builds
 * without the ID send nothing. GA4 counts client-side page changes on its own
 * ("page changes based on browser history events", on by default in the data stream).
 * The matching CSP domains are added in next.config.ts when the ID is present.
 */
export default function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga4-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}

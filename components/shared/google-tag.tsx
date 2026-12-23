"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const GOOGLE_ADS_ID = "AW-18652561571";
const PAGE_VIEW_CONVERSION = `${GOOGLE_ADS_ID}/GwMlCIOTidMdEKOBnr5F`;

/**
 * Google Ads tag, with the "Page view" conversion counted on whichever page a
 * visitor lands on. next/script runs each id once per load, so moving between
 * pages does not count the same visit again.
 *
 * Left off /ride-tracking: the tag sends the page address to Google, and that
 * address holds the private link to somebody's live journey.
 */
export default function GoogleTag() {
  const pathname = usePathname();
  if (pathname.startsWith("/ride-tracking")) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
      <Script id="google-page-view-conversion" strategy="afterInteractive">
        {`gtag('event', 'conversion', {'send_to': '${PAGE_VIEW_CONVERSION}'});`}
      </Script>
    </>
  );
}

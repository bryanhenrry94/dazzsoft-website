import Script from "next/script";

/**
 * Píxeles de conversión. Cada uno se carga solo si su variable está definida:
 *   NEXT_PUBLIC_GA_ID                  → Google Analytics 4 (G-XXXXXXX)
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          → Google Ads (AW-XXXXXXXXX)
 *   NEXT_PUBLIC_GOOGLE_ADS_CONVERSION  → etiqueta de conversión (AW-XXXXXXXXX/abcDEF)
 *   NEXT_PUBLIC_META_PIXEL_ID          → Meta Pixel (Facebook / Instagram)
 */
export function TrackingScripts() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const metaId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const gtagIds = [gaId, adsId].filter(Boolean) as string[];

  return (
    <>
      {gtagIds.length > 0 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagIds[0]}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${gtagIds
              .map((id) => `gtag('config','${id}');`)
              .join("")}`}
          </Script>
        </>
      )}
      {metaId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaId}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}

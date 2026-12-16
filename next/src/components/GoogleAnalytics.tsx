export default function GoogleAnalytics() {
  if (process.env.NODE_ENV !== 'production') return null;

  const id = process.env.NEXT_PUBLIC_GA_ID || 'G-P3MRT25DGF';
  const config = JSON.stringify(id).replace(/</g, '\\u003c');
  const code = `
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ${config}, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  `;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} />
      <script dangerouslySetInnerHTML={{ __html: code }} />
    </>
  );
}

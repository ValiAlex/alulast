import Script from 'next/script';
import { integrations } from '@/lib/site';

// Google consent mode defaults, matching the CookieYes configuration of the previous site.
const consentDefaults = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'granted',
  functionality_storage: 'granted',
  personalization_storage: 'granted',
  security_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'granted',
  ad_personalization: 'denied',
  wait_for_update: 2000
});
`;

/** CookieYes consent banner and Google tag. Only loaded in production builds. */
export function Analytics() {
  if (process.env.NODE_ENV !== 'production') return null;
  const { cookieYesId, googleTagId } = integrations;

  return (
    <>
      {/* Plain inline script: runs while the HTML is parsed, before any tag loads. */}
      <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      {cookieYesId && <Script id="cookieyes" src={`https://cdn-cookieyes.com/client_data/${cookieYesId}/script.js`} />}
      {googleTagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`} strategy="afterInteractive" />
          <Script id="google-tag" strategy="afterInteractive">
            {`gtag('js', new Date()); gtag('config', '${googleTagId}');`}
          </Script>
        </>
      )}
    </>
  );
}

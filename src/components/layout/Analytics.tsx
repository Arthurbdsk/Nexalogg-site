'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useCopy } from '@/i18n/useCopy';
import { siteConfig } from '@/lib/site';
import { aiReferralPayload } from '@/lib/ai-referrals';
import { analyticsConsentEvent, analyticsConsentKey, clearAnalyticsCookies, getAnalyticsConsent, saveAnalyticsConsent, type AnalyticsConsent } from '@/lib/analytics-consent';

function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch { return ''; }
}

/** Basic consent mode: no Google script or analytics event before an affirmative choice. */
export function Analytics() {
  const t = useCopy();
  const pathname = usePathname();
  const [consent, setConsent] = useState<AnalyticsConsent | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [preferences, setPreferences] = useState(false);
  const lastPage = useRef('');
  const initialReferrer = useRef('');
  const { ga4Id, gtmId } = siteConfig.analytics;
  const enabled = Boolean(ga4Id || gtmId);

  useEffect(() => {
    setConsent(getAnalyticsConsent());
    setLoaded(true);
    initialReferrer.current = safeReferrer();
    const update = (event: Event) => setConsent((event as CustomEvent<AnalyticsConsent>).detail);
    const storage = (event: StorageEvent) => {
      if (event.key !== analyticsConsentKey && event.key !== null) return;
      const next = getAnalyticsConsent();
      if (next !== 'granted') { clearAnalyticsCookies(); window.location.reload(); }
      else setConsent(next);
    };
    const open = () => setPreferences(true);
    window.addEventListener(analyticsConsentEvent, update);
    window.addEventListener('storage', storage);
    window.addEventListener('nexallog:cookie-preferences', open);
    return () => {
      window.removeEventListener(analyticsConsentEvent, update);
      window.removeEventListener('storage', storage);
      window.removeEventListener('nexallog:cookie-preferences', open);
    };
  }, []);

  useEffect(() => {
    if (consent !== 'granted' || !ready || !ga4Id) return;
    const url = window.location.origin + pathname;
    if (lastPage.current === url) return;
    window.gtag?.('set', { page_location: url, page_referrer: lastPage.current || initialReferrer.current });
    window.gtag?.('event', 'page_view', {
      page_location: url,
      page_referrer: lastPage.current || initialReferrer.current,
      page_title: document.title,
      ...aiReferralPayload(document.referrer),
    });
    lastPage.current = url;
  }, [pathname, consent, ready, ga4Id]);

  function choose(next: AnalyticsConsent) {
    const wasGranted = consent === 'granted';
    saveAnalyticsConsent(next);
    setConsent(next);
    setPreferences(false);
    if (next === 'denied' && wasGranted) {
      clearAnalyticsCookies();
      window.location.reload();
    }
  }

  if (!enabled) return null;
  return <>
    {consent === 'granted' && ga4Id ? <>
      <Script id="ga4-consent-config" strategy="afterInteractive" onReady={() => setReady(true)}>{`
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
window.gtag('js', new Date());
window.gtag('config', '${ga4Id}', {send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:window.location.origin+window.location.pathname,page_referrer:${JSON.stringify(initialReferrer.current)}});
`}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
    </> : null}
    {consent === 'granted' && !ga4Id && gtmId ? <Script id="gtm-loader" strategy="afterInteractive">{`
window.dataLayer=window.dataLayer||[];
window.dataLayer.push({event:'gtm.js','gtm.start':new Date().getTime()});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${gtmId}';document.head.appendChild(s);
`}</Script> : null}
    {loaded && (consent === null || preferences) ? <section aria-labelledby="cookie-preferences-title" className="tone-light fixed bottom-24 left-4 right-4 z-[70] max-h-[70dvh] overflow-auto border border-line/30 bg-surface p-5 text-content shadow-lg sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-lg sm:p-6">
      <h2 id="cookie-preferences-title" className="text-lg font-bold">{t('Sua escolha de cookies')}</h2>
      <p className="mt-3 text-sm leading-relaxed">{t('Usamos cookies opcionais do Google Analytics para entender as visitas e melhorar o site. Você pode aceitar ou continuar apenas com os recursos essenciais.')}</p>
      <Link href="/politica-de-privacidade#cookies" className="mt-3 inline-block text-sm underline underline-offset-4">{t('Política de Privacidade')}</Link>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose('denied')} className="min-h-11 border border-line/40 px-4 text-sm font-semibold">{t('Somente essenciais')}</button>
        <button type="button" onClick={() => choose('granted')} className="min-h-11 border border-line/40 px-4 text-sm font-semibold">{t('Aceitar medição')}</button>
      </div>
    </section> : null}
  </>;
}

export function CookiePreferencesButton() {
  const t = useCopy();
  return <button type="button" onClick={() => window.dispatchEvent(new Event('nexallog:cookie-preferences'))} className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-content/65 transition-colors hover:text-brand-500">{t('Preferências de cookies')}</button>;
}

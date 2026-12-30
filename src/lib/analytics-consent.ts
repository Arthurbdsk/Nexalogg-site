export const analyticsConsentKey = 'nexallog-analytics-consent-v1';
export const analyticsConsentEvent = 'nexallog:analytics-consent';
export type AnalyticsConsent = 'granted' | 'denied';
const maxAge = 180 * 24 * 60 * 60 * 1000;

export function getAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = JSON.parse(localStorage.getItem(analyticsConsentKey) ?? 'null');
    return saved && ['granted', 'denied'].includes(saved.value) && typeof saved.at === 'number' && Date.now() - saved.at >= 0 && Date.now() - saved.at < maxAge ? saved.value : null;
  } catch { return null; }
}

export function saveAnalyticsConsent(value: AnalyticsConsent) {
  try { localStorage.setItem(analyticsConsentKey, JSON.stringify({ value, at: Date.now() })); } catch { /* The current tab still honours the choice. */ }
  window.dispatchEvent(new CustomEvent(analyticsConsentEvent, { detail: value }));
}

/** Remove analytics cookies when consent is withdrawn, without touching other preferences. */
export function clearAnalyticsCookies() {
  for (const item of document.cookie.split(';')) {
    const name = item.trim().split('=')[0];
    if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
    const host = window.location.hostname.split('.');
    const domains = ['', ...host.map((_, i) => '.' + host.slice(i).join('.'))];
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? '; Domain=' + domain : ''}`;
  }
}

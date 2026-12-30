'use client';

import { siteConfig } from './site';
import { aiReferralPayload } from './ai-referrals';
import { getAnalyticsConsent } from './analytics-consent';

/**
 * Eventos de conversão previstos para o site. Os nomes são estáveis e podem ser
 * mapeados diretamente em GA4 ou GTM sem alteração de código.
 */
export type AnalyticsEvent =
  | 'blog_cta_click'
  | 'blog_video_play'
  | 'blog_calculator_export'
  | 'cta_principal_click'
  | 'cta_metodologia_click'
  | 'cta_solucoes_click'
  | 'recurso_metodologia_click'
  | 'whatsapp_click'
  | 'whatsapp_open'
  | 'telefone_click'
  | 'email_click'
  | 'form_start'
  | 'form_submit'
  | 'form_success'
  | 'form_error'
  | 'scroll_depth';

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const analyticsEnabled = () =>
  Boolean(siteConfig.analytics.ga4Id || siteConfig.analytics.gtmId);

/**
 * Registra um evento. Sem IDs configurados, a chamada é um no-op silencioso,
 * o que mantém o site funcional antes da configuração de analytics.
 */
export function track(event: AnalyticsEvent, payload: EventPayload = {}) {
  if (typeof window === 'undefined' || getAnalyticsConsent() !== 'granted') return;
  // No cookies or browser storage. Referrer may be absent or intentionally reduced.
  const enrichedPayload = { ...payload, ...aiReferralPayload(document.referrer) };
  const data = { event, ...enrichedPayload };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(data);
  }

  if (typeof window.gtag === 'function' && siteConfig.analytics.ga4Id) {
    window.gtag('event', event, enrichedPayload);
  }

  if (!analyticsEnabled() && process.env.NODE_ENV === 'development') {
    // Facilita a validação do plano de medição antes de configurar os IDs.
    console.debug('[analytics]', data);
  }
}

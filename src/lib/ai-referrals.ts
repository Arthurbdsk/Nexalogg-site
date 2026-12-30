/** Only explicitly recognised assistant hosts; search engines are not all AI traffic. */
const assistantHosts: Record<string, string> = {
  'chatgpt.com': 'chatgpt',
  'www.chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'claude.ai': 'claude',
  'www.claude.ai': 'claude',
  'perplexity.ai': 'perplexity',
  'www.perplexity.ai': 'perplexity',
  'gemini.google.com': 'gemini',
  'copilot.microsoft.com': 'copilot',
};

/**
 * Pure allowlist classification. Never return the URL, path, query, or prompt.
 * Missing referrers and ordinary Google/Bing searches remain unclassified.
 */
export function classifyAiReferrer(referrer: string): string | undefined {
  if (!referrer) return undefined;
  try {
    const url = new URL(referrer);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
    return Object.hasOwn(assistantHosts, url.hostname) ? assistantHosts[url.hostname] : undefined;
  } catch {
    return undefined;
  }
}

export function aiReferralPayload(referrer: string): Record<string, string> {
  const source = classifyAiReferrer(referrer);
  return source ? { acquisition_channel: 'ai_referral', ai_source: source } : {};
}

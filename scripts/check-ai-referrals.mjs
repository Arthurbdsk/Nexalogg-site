import assert from 'node:assert/strict';
import { classifyAiReferrer, aiReferralPayload } from '../src/lib/ai-referrals.ts';

for (const [url, source] of [
  ['https://chatgpt.com/', 'chatgpt'],
  ['https://CHATGPT.COM/c/private?prompt=confidential', 'chatgpt'],
  ['https://chat.openai.com/', 'chatgpt'],
  ['https://www.perplexity.ai/search/private', 'perplexity'],
  ['https://claude.ai/chat/private', 'claude'],
  ['https://gemini.google.com/app/private', 'gemini'],
  ['https://copilot.microsoft.com/chats/private', 'copilot'],
]) assert.equal(classifyAiReferrer(url), source, url);

for (const url of [
  '', 'not a URL', '/local/path', 'https://www.google.com/search?q=test',
  'https://www.bing.com/search?q=test', 'https://chatgpt.com.attacker.example/',
  'https://attacker.example/?source=chatgpt.com', 'https://chatgpt.com@attacker.example/',
  'https://evilchatgpt.com/', 'https://untrusted.claude.ai/', 'javascript:alert(1)',
  'https://constructor/', 'https://toString/',
]) assert.equal(classifyAiReferrer(url), undefined, url);

assert.deepEqual(aiReferralPayload('https://chatgpt.com/c/secret?prompt=personal'), {
  acquisition_channel: 'ai_referral', ai_source: 'chatgpt',
});
assert.deepEqual(aiReferralPayload(''), {});
assert(!JSON.stringify(aiReferralPayload('https://chatgpt.com/c/secret?prompt=personal')).includes('secret'));
console.log('OK AI referral allowlist, spoofed hosts, unknown sources and no URL/query exposure');

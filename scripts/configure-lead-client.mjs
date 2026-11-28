import { writeFile } from 'node:fs/promises';

const raw = process.env.GC_LEAD_ENDPOINT?.trim();
const key = process.env.GC_TURNSTILE_SITE_KEY?.trim() || '';
const endpoint = raw ? new URL(raw) : null;
if (
  endpoint &&
  (endpoint.protocol !== 'https:' ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash ||
    endpoint.pathname !== '/' ||
    !/^[A-Za-z0-9_-]{10,100}$/.test(key))
) {
  throw new Error('Use a public HTTPS API origin and a Turnstile site key.');
}
const out = `export const endpoint = ${JSON.stringify(endpoint?.origin || '')};\nexport const turnstileSiteKey = ${JSON.stringify(endpoint ? key : '')};\n`;
await writeFile(new URL('../dist/service-config.js', import.meta.url), out);

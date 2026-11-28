import { endpoint } from './service-config.js';

const sourceKey = 'gc-utm-source';
const source = (new URLSearchParams(location.search).get('utm_source') || '')
  .toLowerCase()
  .replace(/[^a-z0-9._-]/g, '')
  .slice(0, 60);
let attributedSource = source;
try {
  if (source) sessionStorage.setItem(sourceKey, source);
  attributedSource = source || sessionStorage.getItem(sourceKey) || '';
} catch {
  /* Navigation still works when storage is blocked. */
}

export const utmSource = attributedSource;
export function track(event, project = '', detail = '') {
  if (!endpoint) return;
  fetch(`${endpoint}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, project, detail, utm_source: utmSource }),
    keepalive: true,
  }).catch(() => {});
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const target = new URL(link.href);
  if (target.origin !== location.origin) return;
  const project =
    document.body.dataset.project || target.searchParams.get('project') || '';
  if (target.pathname.endsWith('/Green-Cold-PQ-Lite.pdf'))
    track('pq_lite_download', project);
  if (
    target.pathname.endsWith('/inquiry.html') &&
    target.searchParams.get('type') === 'full-pq'
  )
    track('full_pq_request', project);
});

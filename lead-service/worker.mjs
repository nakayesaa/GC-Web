const projects = new Set([
  '',
  'crah-retrofit',
  'electrical-fitout',
  'cleanroom-fitout',
]);
const sectors = new Set([
  '',
  'data-centres',
  'electronics',
  'food-pharma',
  'industrial',
]);
const types = new Set(['project', 'capabilities', 'full-pq']);
const events = new Set([
  'project_view',
  'viewer_interaction',
  'pq_lite_download',
  'full_pq_request',
]);
const projectNames = {
  'crah-retrofit': 'CRAH Replacement in an Operating Data Hall',
  'electrical-fitout': 'Data Centre Electrical Distribution Fit-Out',
  'cleanroom-fitout': 'Electronics Manufacturing Cleanroom Fit-Out',
};
const sectorNames = {
  'data-centres': 'Data Centres',
  electronics: 'Electronics Manufacturing',
  'food-pharma': 'Food & Pharmaceuticals',
  industrial: 'Other Industrial Facilities',
};
const short = (value, n) =>
  typeof value === 'string' ? value.trim().slice(0, n) : '';
const utm = (value) =>
  short(value, 60)
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '');
const response = (body, status, origin) =>
  Response.json(body, {
    status,
    headers: {
      'Access-Control-Allow-Origin': origin,
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    },
  });

async function limited(request, env, route, max) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const hour = Math.floor(Date.now() / 3600000);
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(env.RATE_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const digest = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${route}:${hour}:${ip}`),
  );
  const hash = Array.from(new Uint8Array(digest), (n) =>
    n.toString(16).padStart(2, '0'),
  ).join('');
  const row = await env.DB.prepare(
    `INSERT INTO rate_windows VALUES (?, 1, ?)
    ON CONFLICT(key) DO UPDATE SET hits = hits + 1 RETURNING hits`,
  )
    .bind(hash, (hour + 2) * 3600)
    .first();
  return row.hits > max;
}

async function readPayload(request) {
  if (
    !(request.headers.get('Content-Type') || '').startsWith('application/json')
  )
    return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > 8192) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const data = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    data.set(chunk, offset);
    offset += chunk.length;
  }
  try {
    return JSON.parse(new TextDecoder().decode(data));
  } catch {
    return null;
  }
}

function eventInsert(env, event, project, detail, source, now) {
  return env.DB.prepare(
    'INSERT INTO events (event, project, detail, utm_source, created_at) VALUES (?, ?, ?, ?, ?)',
  ).bind(event, project, detail, source, now);
}

async function notify(env, lead) {
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `green-cold-inquiry/${lead.id}`,
      },
      body: JSON.stringify({
        from: env.SALES_FROM,
        to: [env.SALES_TO],
        reply_to: lead.email,
        subject: `Green Cold website | ${lead.type}`,
        text: [
          `Inquiry ID: ${lead.id}`,
          `Received: ${lead.created_at}`,
          `Company: ${lead.company}`,
          `Name: ${lead.name}`,
          `Work email: ${lead.email}`,
          `Sector: ${sectorNames[lead.sector] || 'Not selected'}`,
          `Project: ${projectNames[lead.project] || 'Not selected'}`,
          `UTM source: ${lead.utm_source || 'Direct'}`,
          '',
          lead.message,
        ].join('\n'),
      }),
    });
    if (!result.ok) return;
    await env.DB.prepare(
      'UPDATE leads SET notified_at = ? WHERE id = ? AND notified_at IS NULL',
    )
      .bind(new Date().toISOString(), lead.id)
      .run();
  } catch {
    // The pending record is retried by the scheduled job.
  }
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin');
    const path = new URL(request.url).pathname;
    if (origin !== env.WEB_ORIGIN || !['/inquiries', '/events'].includes(path))
      return new Response(null, { status: 403 });
    if (request.method === 'OPTIONS')
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          Vary: 'Origin',
        },
      });
    if (request.method !== 'POST')
      return response({ error: 'Method unavailable.' }, 405, origin);
    if (
      !env.RATE_SECRET ||
      (path === '/inquiries' &&
        (!env.TURNSTILE_SECRET ||
          !env.RESEND_API_KEY ||
          !env.SALES_FROM ||
          !env.SALES_TO))
    )
      return response({ error: 'Service unavailable.' }, 503, origin);
    try {
      const data = await readPayload(request);
      if (!data || typeof data !== 'object' || Array.isArray(data))
        return response({ error: 'Invalid request.' }, 400, origin);
      const project = short(data.project, 40);
      const source = utm(data.utm_source);
      const now = new Date().toISOString();
      if (!projects.has(project))
        return response({ error: 'Invalid project.' }, 400, origin);
      if (await limited(request, env, path, path === '/events' ? 180 : 12))
        return response(
          { error: 'Too many requests. Try again later.' },
          429,
          origin,
        );
      if (path === '/events') {
        const detail = short(data.detail, 40).replace(/[^a-z0-9_-]/gi, '');
        if (!events.has(data.event))
          return response({ error: 'Unknown event.' }, 400, origin);
        await eventInsert(env, data.event, project, detail, source, now).run();
        return response({ ok: true }, 202, origin);
      }
      const lead = {
        id: short(data.id, 36),
        company: short(data.company, 100),
        email: short(data.email, 150),
        name: short(data.name, 80),
        message: short(data.message, 650),
        sector: short(data.sector, 40),
        project,
        type: short(data.type, 20),
        utm_source: source,
        created_at: now,
      };
      if (
        !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(lead.id) ||
        !lead.name ||
        !lead.company ||
        !lead.message ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ||
        !sectors.has(lead.sector) ||
        !types.has(lead.type) ||
        (lead.type === 'capabilities' && !lead.sector)
      )
        return response(
          { error: 'Check the required fields and email address.' },
          400,
          origin,
        );
      const existing = await env.DB.prepare(
        'SELECT id FROM leads WHERE id = ? AND lower(email) = lower(?)',
      )
        .bind(lead.id, lead.email)
        .first();
      if (existing) return response({ ok: true, id: existing.id }, 200, origin);
      const token = short(data.challenge, 2048);
      if (!token)
        return response({ error: 'Complete the security check.' }, 400, origin);
      const check = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET,
            response: token,
          }),
          signal: AbortSignal.timeout(8000),
        },
      );
      const verified = await check.json();
      if (
        !verified.success ||
        verified.hostname !== new URL(origin).hostname ||
        verified.action !== 'inquiry'
      ) {
        return response(
          { error: 'Security check expired. Try again.' },
          400,
          origin,
        );
      }
      const insert = env.DB.prepare(
        'INSERT INTO leads (id, company, email, name, message, sector, project, type, utm_source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      ).bind(
        lead.id,
        lead.company,
        lead.email,
        lead.name,
        lead.message,
        lead.sector,
        lead.project,
        lead.type,
        source,
        now,
      );
      await env.DB.batch([
        insert,
        eventInsert(env, 'inquiry_success', project, lead.type, source, now),
      ]);
      ctx.waitUntil(notify(env, lead));
      return response({ ok: true, id: lead.id }, 201, origin);
    } catch {
      return response(
        { error: 'Unable to process this request. Please try again.' },
        503,
        origin,
      );
    }
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(
      (async () => {
        const { results } = await env.DB.prepare(
          'SELECT * FROM leads WHERE notified_at IS NULL ORDER BY created_at LIMIT 20',
        ).all();
        for (const lead of results) await notify(env, lead);
        await env.DB.prepare('DELETE FROM rate_windows WHERE expires < ?')
          .bind(Math.floor(Date.now() / 1000))
          .run();
      })(),
    );
  },
};

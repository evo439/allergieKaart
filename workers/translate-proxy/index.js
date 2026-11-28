/**
 * Cloudflare Worker proxy for MyAllergyCard.app custom term auto-translation.
 * Keeps DEEPL_API_KEY secret on the server and caches translations at the Cloudflare edge.
 */

const DEEPL_TARGET_MAP = {
  en: 'EN-US',
  nl: 'NL',
  de: 'DE',
  fr: 'FR',
  es: 'ES',
  it: 'IT',
  pt: 'PT-PT',
  pl: 'PL',
  tr: 'TR',
  el: 'EL',
  ja: 'JA',
  zh: 'ZH-HANS',
  'zh-TW': 'ZH-HANT',
  ko: 'KO',
  id: 'ID',
  ar: 'AR',
  he: 'HE',
  sv: 'SV',
  da: 'DA',
  no: 'NB',
  cs: 'CS',
  hu: 'HU',
  ro: 'RO',
  bg: 'BG',
};

const ALLOWED_ORIGINS = new Set([
  'https://myallergycard.app',
  'https://www.myallergycard.app',
  'https://myallergycard.pages.dev',
  'http://localhost:4321',
  'http://127.0.0.1:4321',
]);

function corsHeaders(origin) {
  const isLocalDev = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const isPagesPreview = /^https:\/\/[a-z0-9-]+\.myallergycard\.pages\.dev$/.test(origin);
  const allowOrigin =
    ALLOWED_ORIGINS.has(origin) || isLocalDev || isPagesPreview
      ? origin
      : 'https://myallergycard.app';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST') {
      return Response.json({ error: 'Method not allowed' }, { status: 405, headers });
    }

    if (!env.DEEPL_API_KEY) {
      return Response.json({ error: 'Translation service not configured' }, { status: 503, headers });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: 'Invalid JSON' }, { status: 400, headers });
    }

    const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 260) : '';
    const targetCode = DEEPL_TARGET_MAP[body?.targetLang];
    if (!text || !targetCode) {
      return Response.json({ translatedText: text }, { status: 200, headers });
    }

    // Edge cache lookup to save DeepL Free monthly character quota
    const cache = caches.default;
    const cacheUrl = new URL(request.url);
    cacheUrl.pathname = `/cache/${targetCode}/${encodeURIComponent(text.toLowerCase())}`;
    const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
    const cachedRes = await cache.match(cacheKey);
    if (cachedRes) {
      const data = await cachedRes.json();
      return Response.json(data, { status: 200, headers });
    }

    const deeplEndpoint = env.DEEPL_API_KEY.endsWith(':fx')
      ? 'https://api-free.deepl.com/v2/translate'
      : 'https://api.deepl.com/v2/translate';

    const deeplRes = await fetch(deeplEndpoint, {
      method: 'POST',
      headers: {
        Authorization: `DeepL-Auth-Key ${env.DEEPL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: [text],
        target_lang: targetCode,
      }),
    });

    if (!deeplRes.ok) {
      return Response.json({ translatedText: text }, { status: 200, headers });
    }

    const deeplJson = await deeplRes.json();
    const translatedText = deeplJson?.translations?.[0]?.text?.trim() || text;
    const payload = { translatedText };

    ctx.waitUntil(
      cache.put(
        cacheKey,
        new Response(JSON.stringify(payload), {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'public, max-age=2592000',
          },
        })
      )
    );

    return Response.json(payload, { status: 200, headers });
  },
};

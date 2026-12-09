// EdgeOne Pages Edge Function.
// Route: /api/officer-auth
// Reads the OFFICER_PASSWORD environment variable (EdgeOne console) at runtime.
// Set OFFICER_PASSWORD under Project Settings > Environment Variables, or in the
// Edge Functions environment variable / secret section of the EdgeOne console.

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}

function readEnv(context) {
  const ctxEnv = (context && context.env) || null;
  if (ctxEnv && ctxEnv.OFFICER_PASSWORD) return ctxEnv;
  try {
    if (typeof env !== 'undefined' && env && env.OFFICER_PASSWORD) return env;
  } catch (e) {}
  return ctxEnv || {};
}

function safeEqual(a, b) {
  const x = String(a == null ? '' : a);
  const y = String(b == null ? '' : b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

export default async function onRequest(context) {
  const request = context.request;
  const envs = readEnv(context);

  if (request.method === 'GET') {
    return json({ enabled: !!envs.OFFICER_PASSWORD });
  }

  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  if (!envs.OFFICER_PASSWORD) {
    return json({ ok: false, error: 'not_configured' });
  }

  let body = null;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const password = body && typeof body.password === 'string' ? body.password : '';
  const ok = password.length > 0 && safeEqual(password, envs.OFFICER_PASSWORD);
  return json({ ok: ok });
}

/* POST /api/ev  {e, s}  funnel counter for the free test page (test/).
   One KV key per day + source + event: ev:<YYYY-MM-DD Tunis>:<src>:<event> = count. No personal data stored.
   Read with POST /api/admin {key, op:'stats'} (page: /stats/). */
import { J, CORS, body } from '../_lib.js';
const EVENTS = ['view', 'start', 'done', 'pay', 'wa', 'card', 'inst', 'share'], SRC = ['ads', 'direct'];
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.LIC) return J({ ok: false }, 503);
  const b = await body(request);
  if (!b || !EVENTS.includes(b.e)) return J({ ok: false }, 400);
  const src = SRC.includes(b.s) ? b.s : 'direct';
  if (/bot|crawl|spider|facebookexternalhit|preview/i.test(request.headers.get('user-agent') || '')) return J({ ok: true, skip: 1 });
  const day = new Date(Date.now() + 3600e3).toISOString().slice(0, 10), key = 'ev:' + day + ':' + src + ':' + b.e;
  const n = parseInt(await env.LIC.get(key) || '0', 10) + 1;
  await env.LIC.put(key, String(n), { metadata: { n } });
  return J({ ok: true });
}

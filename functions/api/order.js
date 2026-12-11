/* POST /api/order {o}  -> {ok:true, code} once the payment of that checkout succeeded
                         -> {ok:false, why:'wait', status} while Dodo has not confirmed yet ('unknown' for a bad token, 'failed' if refused)
   Asks Dodo directly, so the code shows even if the webhook is late. */
import { J, CORS, body, dodo, dodoOn, issue } from '../_lib.js';
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env }) {
  if (!dodoOn(env)) return J({ ok: false, why: 'off' }, 503);
  const b = await body(request) || {}, t = String(b.o || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
  if (t.length < 16) return J({ ok: false, why: 'unknown' });
  const r = await env.LIC.get('o:' + t, 'json');
  if (!r) return J({ ok: false, why: 'unknown' });
  if (r.code) return J({ ok: true, code: r.code });
  const s = await dodo(env, 'GET', '/checkouts/' + encodeURIComponent(r.sid));
  const st = s && s.payment_status || 'pending';
  if (st === 'succeeded' && s.payment_id) {
    const code = await issue(env, s.payment_id, s.customer_email, t);
    r.code = code; r.pid = s.payment_id; await env.LIC.put('o:' + t, JSON.stringify(r));
    return J({ ok: true, code });
  }
  return J({ ok: false, why: /^(failed|cancelled)$/.test(st) ? 'failed' : 'wait', status: st });
}

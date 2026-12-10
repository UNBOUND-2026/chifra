/* POST /api/lic  {code, dev, fp, desc}  ->  {ok:true} | {ok:false, why:'taken'|'blocked'|'bad'|'off'}
   First device to send a code owns it. The same phone may add up to MAXDEV browsers (same fp).
   A released code (empty device list) goes to the next device that asks. */
import { parse, J, CORS, body, save, MAXDEV } from '../_lib.js';
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env }) {
  if (!env.LIC) return J({ ok: false, why: 'off' }, 503);
  const b = await body(request); if (!b) return J({ ok: false, why: 'bad' }, 400);
  const p = parse(b.code), dev = String(b.dev || '').slice(0, 40), fp = String(b.fp || '').slice(0, 16), desc = String(b.desc || '').slice(0, 60);
  if (!p || dev.length < 8) return J({ ok: false, why: 'bad' });
  const key = 'c:' + p.body, now = Date.now();
  let r = await env.LIC.get(key, 'json');
  if (!r) { await save(env, key, { code: p.code, at: now, seen: now, fp, desc, d: [dev], n: 1 }); return J({ ok: true, first: true }); }
  if (r.blk) return J({ ok: false, why: 'blocked' });
  r.d = r.d || [];
  if (!r.d.length) { Object.assign(r, { d: [dev], fp, desc, seen: now, n: (r.n || 0) + 1, rel: now }); await save(env, key, r); return J({ ok: true }); }
  if (r.d.indexOf(dev) >= 0) { if (now - (r.seen || 0) > 3 * 864e5) { r.seen = now; await save(env, key, r); } return J({ ok: true }); }
  if (fp && fp === r.fp && r.d.length < MAXDEV) { r.d.push(dev); r.n = (r.n || 0) + 1; r.seen = now; await save(env, key, r); return J({ ok: true }); }
  /* refused: count the attempt (at most one write per hour) so Racem can see sharing tries */
  if (now - (r.tryAt || 0) > 36e5) { r.tries = (r.tries || 0) + 1; r.tryAt = now; r.tryDesc = desc; await save(env, key, r); }
  return J({ ok: false, why: 'taken' });
}

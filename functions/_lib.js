/* Shared helpers for the Code Humain licence functions (Cloudflare Pages Functions).
   Needs, in the Pages project settings: a KV namespace bound as LIC, and a secret ADMIN_KEY. */
export const AB = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', SALT = 'chifra-lic-2026|', MAXDEV = 3;
export function fnv(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); }
export function chk(body) { let h = parseInt(fnv(SALT + body), 16), o = ''; for (let i = 0; i < 3; i++) { o += AB[h % AB.length]; h = Math.floor(h / AB.length); } return o; }
/* 'CH-AB2C-XYZ' (any spacing/dashes) -> {body, code} when the check letters match, else null */
export function parse(raw) {
  const c = String(raw || '').toUpperCase().replace(/[^0-9A-Z]/g, ''), m = /^CH([2-9A-HJ-NP-Z]{4})([2-9A-HJ-NP-Z]{3})$/.exec(c);
  return m && chk(m[1]) === m[2] ? { body: m[1], code: 'CH-' + m[1] + '-' + m[2] } : null;
}
export const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
export const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS } });
export async function body(request) { try { return JSON.parse(await request.text()); } catch (e) { return null; } }
/* the record is kept both as the value and as metadata, so the admin list needs one call */
export const save = (env, key, r) => env.LIC.put(key, JSON.stringify(r), { metadata: r });

/* ---------- Dodo Payments (card checkout from abroad) ----------
   Needs, in the Pages project settings (Production):
     DODO_API_KEY         secret  (Dodo dashboard > Developer > API keys)
     DODO_WEBHOOK_SECRET  secret  (Dodo dashboard > Developer > Webhooks, starts with whsec_)
     DODO_PRODUCT_ID      text    (the Code Humain product, pdt_...)
     DODO_MODE            text    'live' for real payments; anything else = test mode
     DODO_PRICE           text    optional label shown on the button, e.g. '$12.99'
   KV keys used besides c:  o:<order token> = {sid, at, code?, pid?}   p:<payment_id> = {code, at, email, order} */
export const dodoBase = env => env.DODO_MODE === 'live' ? 'https://live.dodopayments.com' : 'https://test.dodopayments.com';
export const dodoOn = env => !!(env.LIC && env.DODO_API_KEY && env.DODO_PRODUCT_ID);
export async function dodo(env, method, path, data) {
  const res = await fetch(dodoBase(env) + path, { method, headers: { authorization: 'Bearer ' + env.DODO_API_KEY, 'content-type': 'application/json' }, body: data ? JSON.stringify(data) : undefined });
  const txt = await res.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
  if (!res.ok) { console.log('dodo', method, path, res.status, txt.slice(0, 300)); return null; }
  return j;
}
export function rnd(n, ab = AB) { const a = crypto.getRandomValues(new Uint8Array(n)); let s = ''; for (const x of a) s += ab[x % ab.length]; return s; }
/* One code per payment (same payment = same code, whoever asks first: webhook or the thank-you page).
   The code is created ahead in KV with no device, so the first phone that activates it owns it (see lic.js). */
export async function issue(env, pid, email, order) {
  const pk = 'p:' + pid, old = await env.LIC.get(pk, 'json');
  if (old) return old.code;
  let b = rnd(4);
  for (let i = 0; i < 20 && await env.LIC.get('c:' + b); i++) b = rnd(4);
  const code = 'CH-' + b + '-' + chk(b), now = Date.now();
  await save(env, 'c:' + b, { code, at: now, d: [], n: 0, note: ('Carte ' + (email || '')).slice(0, 60), pay: pid });
  await env.LIC.put(pk, JSON.stringify({ code, at: now, email: email || '', order: order || '' }));
  if (order) { const ok = 'o:' + order, o = await env.LIC.get(ok, 'json'); if (o && !o.code) { o.code = code; o.pid = pid; await env.LIC.put(ok, JSON.stringify(o)); } }
  return code;
}

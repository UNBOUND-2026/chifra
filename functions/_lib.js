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

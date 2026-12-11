/* POST /api/dodo  — Dodo Payments webhook (URL to paste in Dodo: https://codehumain.pages.dev/api/dodo)
   Checks the Standard Webhooks signature with DODO_WEBHOOK_SECRET, then:
     payment.succeeded              -> creates the buyer's code (same code the thank-you page shows)
     refund.succeeded, dispute.opened -> blocks that payment's code */
import { J, save, issue } from '../_lib.js';
const enc = new TextEncoder();
async function signed(secret, id, ts, raw, header) {
  if (!secret || !id || !ts || !header) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  let key; try { key = Uint8Array.from(atob(secret.replace(/^whsec_/, '')), c => c.charCodeAt(0)); } catch (e) { return false; }
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(id + '.' + ts + '.' + raw)));
  const want = btoa(String.fromCharCode(...mac));
  return header.split(' ').some(p => { const [v, sig] = p.split(','); if (v !== 'v1' || !sig || sig.length !== want.length) return false; let d = 0; for (let i = 0; i < sig.length; i++) d |= sig.charCodeAt(i) ^ want.charCodeAt(i); return d === 0; });
}
export async function onRequestPost({ request, env }) {
  if (!env.LIC || !env.DODO_WEBHOOK_SECRET) return J({ ok: false, why: 'off' }, 503);
  const raw = await request.text(), h = request.headers;
  if (!await signed(env.DODO_WEBHOOK_SECRET, h.get('webhook-id'), h.get('webhook-timestamp'), raw, h.get('webhook-signature'))) return J({ ok: false, why: 'sig' }, 401);
  let ev; try { ev = JSON.parse(raw); } catch (e) { return J({ ok: false, why: 'bad' }, 400); }
  const d = ev.data || {}, type = ev.type || '';
  if (type === 'payment.succeeded' && d.payment_id) {
    const code = await issue(env, d.payment_id, d.customer && d.customer.email, d.metadata && d.metadata.order);
    return J({ ok: true, code });
  }
  if ((type === 'refund.succeeded' || type === 'dispute.opened') && d.payment_id) {
    const p = await env.LIC.get('p:' + d.payment_id, 'json');
    if (p) { const key = 'c:' + p.code.split('-')[1], r = await env.LIC.get(key, 'json'); if (r && !r.blk) { r.blk = Date.now(); r.note = ((r.note || '') + ' · ' + (type === 'refund.succeeded' ? 'remboursé' : 'litige')).slice(0, 60); await save(env, key, r); } }
    return J({ ok: true });
  }
  return J({ ok: true, ignored: type });
}

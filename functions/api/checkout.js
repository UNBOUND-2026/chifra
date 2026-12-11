/* POST /api/checkout  {op:'cfg'}            -> {ok, price}   (is card payment switched on? the teaser hides the button if not)
   POST /api/checkout  {lang:'fr'|'en'}      -> {ok, url}     (a Dodo hosted checkout page; after paying, Dodo sends the buyer to /merci/?o=<token>) */
import { J, CORS, body, dodo, dodoOn, rnd } from '../_lib.js';
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env }) {
  const b = await body(request) || {};
  if (!dodoOn(env)) return J({ ok: false, why: 'off' });
  if (b.op === 'cfg') return J({ ok: true, price: env.DODO_PRICE || '' });
  const lang = b.lang === 'en' ? 'en' : 'fr', t = rnd(20, 'abcdefghijkmnpqrstuvwxyz23456789'), origin = new URL(request.url).origin;
  const s = await dodo(env, 'POST', '/checkouts', {
    product_cart: [{ product_id: env.DODO_PRODUCT_ID, quantity: 1 }],
    return_url: origin + '/merci/?o=' + t + '&l=' + lang,
    metadata: { order: t, src: 'codehumain', lang },
    feature_flags: { allow_currency_selection: true }
  });
  if (!s || !s.checkout_url) return J({ ok: false, why: 'dodo' }, 502);
  await env.LIC.put('o:' + t, JSON.stringify({ sid: s.session_id, at: Date.now() }), { expirationTtl: 30 * 864e2 });
  return J({ ok: true, url: s.checkout_url });
}

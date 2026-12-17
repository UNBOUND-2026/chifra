/* POST /api/admin  {key, op, code?, note?}
   op: 'list' | 'stats' (funnel counters of the free test) | 'release' (frees all devices, next device to open takes it) | 'block' | 'unblock' | 'note' | 'add' (create a record ahead, e.g. to block a code nobody has used yet) */
import { parse, J, CORS, body, save } from '../_lib.js';
export const onRequestOptions = () => new Response(null, { status: 204, headers: CORS });
export async function onRequestPost({ request, env }) {
  if (!env.LIC || !env.ADMIN_KEY) return J({ ok: false, why: 'off' }, 503);
  const b = await body(request);
  if (!b || typeof b.key !== 'string' || b.key !== env.ADMIN_KEY) { await new Promise(r => setTimeout(r, 800)); return J({ ok: false, why: 'key' }, 403); }
  if (b.op === 'list') {
    const out = []; let cursor;
    do { const l = await env.LIC.list({ prefix: 'c:', cursor }); for (const k of l.keys) out.push(k.metadata || { code: k.name }); cursor = l.list_complete ? null : l.cursor; } while (cursor);
    return J({ ok: true, list: out });
  }
  if (b.op === 'stats') { /* funnel counters written by /api/ev */
    const out = {}; let cursor;
    do { const l = await env.LIC.list({ prefix: 'ev:', cursor }); for (const k of l.keys) out[k.name.slice(3)] = (k.metadata && k.metadata.n) || 0; cursor = l.list_complete ? null : l.cursor; } while (cursor);
    return J({ ok: true, stats: out });
  }
  const p = parse(b.code); if (!p) return J({ ok: false, why: 'bad' });
  const key = 'c:' + p.body, now = Date.now();
  let r = await env.LIC.get(key, 'json') || { code: p.code, at: now, d: [], n: 0 };
  if (b.op === 'release') { r.d = []; r.fp = ''; r.rel = now; }
  else if (b.op === 'block') r.blk = now;
  else if (b.op === 'unblock') delete r.blk;
  else if (b.op === 'note') r.note = String(b.note || '').slice(0, 60);
  else if (b.op !== 'add') return J({ ok: false, why: 'op' });
  await save(env, key, r);
  return J({ ok: true, rec: r });
}

import {scene, h, set, esc, url, clamp, mix, span, ease, expo, back, hash} from '../../kit.js';

// Comments answered on their own, then a DM: a chat thread on one flat field. Each message lands as a rounded bubble
// with its avatar outside it — the commenters on the left, your automatic replies on the right in the accent — and
// the whole thread slides up as it grows so it stays centred in the frame. Then "typing" dots appear under the last
// reply and the pill grows into the DM card (your message, a link preview, "Sent automatically"), and a burst of
// hearts rises through the frame. Motion grammar: a recentring stack, a pill that grows into a card, a reaction burst.
// items: [{from: 'them'|'me', name, text, at}] — `name` shows on a commenter's bubble, `tag` (default "Auto-reply")
// on yours. label: {text, at} a centred line before the DM. dm: {at, typingAt, text, link, title, sent} or null.
// burstAt: when the hearts rise (null: none). Light mode draws Bubilet-style ink outlines; ink mode is flat on black.
export const meta = {duration: 4};
export const defaults = {
  mode: 'ink', logo: '', cy: 900, top: 250, bottom: 1480, tag: 'Auto-reply',
  items: [
    {from: 'them', name: 'maria.garcia', text: 'How much is it?', at: .15},
    {from: 'me', text: 'Sent you the details in DMs!', at: .7},
    {from: 'them', name: 'leo.builds', text: 'Link please 🙏', at: 1.2},
    {from: 'me', text: 'Check your DMs 🙌', at: 1.6},
  ],
  label: {text: 'Direct message · Maria', at: 2.0},
  dm: {typingAt: 2.2, at: 2.6, text: "Hi Maria! Here's everything you asked for", link: 'posteahora.com', title: 'PosteAhora', sent: 'Sent automatically'},
  burstAt: 3.0,
};

const INK = '#14161c', VIOLET = '#824cff', LIME = '#e6f75a', WHITE = '#ffffff';
const AV = 100, GAP = 30, MAXW = 760, LX = 170, RX = 910;     // avatar size, gap between items, bubble width, bubble edges

export async function mount(el, props = defaults) {
  const p = {...defaults, ...props, dm: props.dm === null ? null : {...defaults.dm, ...(props.dm ?? {})}};
  const light = p.mode !== 'ink';
  const {root} = scene(el, {mode: light ? 'light' : 'ink', ambient: false});
  const line = light ? `3px solid ${INK}` : 'none';
  const themBg = WHITE, themInk = INK, meBg = VIOLET, meInk = WHITE;
  const stack = h(root, 'a', {left: 0, top: 0, width: 1080, height: 1920});

  // Bubbles and avatars, built once. Each item: its node, its avatar, its height (measured once the font is in).
  const avatar = (it, i) => {
    if (it.from === 'me') return h(stack, 'a', {left: 0, top: 0, width: AV, height: AV, borderRadius: AV * .24, overflow: 'hidden', background: VIOLET, border: line, boxSizing: 'border-box'},
      p.logo ? `<img src="${esc(url(p.logo))}" style="width:100%;height:100%;object-fit:cover;display:block">` : '');
    const bg = [LIME, WHITE][i % 2];
    return h(stack, 'a', {left: 0, top: 0, width: AV, height: AV, borderRadius: '50%', background: bg, border: line, boxSizing: 'border-box', display: 'flex',
      alignItems: 'center', justifyContent: 'center', font: '800 38px/1 Akt', color: INK}, esc(String(it.name || '?').slice(0, 1).toUpperCase()));
  };
  const items = p.items.map((it, i) => {
    const me = it.from === 'me';
    const n = h(stack, 'a', {left: 0, top: 0, maxWidth: MAXW, padding: '26px 36px 28px', borderRadius: 36, border: line, boxSizing: 'border-box',
      background: me ? meBg : themBg, color: me ? meInk : themInk, font: '500 50px/1.22 Akt', letterSpacing: '-.01em'},
      `${me ? `<div style="display:inline-block;margin-bottom:12px;padding:7px 14px;border-radius:999px;background:${LIME};color:${INK};font:700 26px/1 Akt;letter-spacing:.02em">${esc(it.tag ?? p.tag)}</div>`
             : `<div style="margin-bottom:6px;font:700 28px/1.1 Akt;color:#66666c">${esc(it.name ?? '')}</div>`}<div>${esc(it.text)}</div>`);
    return {kind: 'msg', me, n, av: avatar(it, i), at: it.at};
  });
  const rows = [...items];
  if (p.label?.text) rows.push({kind: 'label', at: p.label.at, n: h(stack, 'a', {left: 0, top: 0, font: '600 34px/1 Akt', letterSpacing: '.02em', color: light ? '#66666c' : '#a6a8b0',
    whiteSpace: 'nowrap', padding: '14px 24px', borderRadius: 999, border: light ? `2px solid ${INK}` : '2px solid #3a3d47'}, esc(p.label.text))});

  // The DM: a typing pill under the thread that grows into the message card.
  let dm = null;
  if (p.dm) {
    const CW = 820, box = h(stack, 'a', {left: 0, top: 0, overflow: 'hidden', background: WHITE, border: line, boxSizing: 'border-box', borderRadius: 36});
    const dots = h(box, 'a', {left: 0, top: 0, width: 150, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12},
      [0, 1, 2].map(() => `<i style="width:14px;height:14px;border-radius:50%;background:${INK};display:block"></i>`).join(''));
    const body = h(box, 'a', {left: 0, top: 0, width: CW, padding: '30px 32px', boxSizing: 'border-box', color: INK},
      `<div style="font:500 48px/1.22 Akt;letter-spacing:-.01em">${esc(p.dm.text)}</div>
       <div style="display:flex;align-items:center;gap:22px;margin-top:24px;padding:18px;border-radius:24px;background:#f1f2f5">
         <div style="width:96px;height:96px;border-radius:23px;overflow:hidden;background:${VIOLET};flex:none">${p.logo ? `<img src="${esc(url(p.logo))}" style="width:100%;height:100%;object-fit:cover;display:block">` : ''}</div>
         <div><div style="font:700 34px/1.1 Akt">${esc(p.dm.title)}</div><div style="font:500 28px/1.2 Akt;color:#66666c;margin-top:6px">${esc(p.dm.link)}</div></div>
       </div>
       <div style="display:flex;align-items:center;gap:10px;margin-top:20px;font:600 24px/1 Akt;color:#66666c">
         <span style="width:30px;height:30px;border-radius:50%;background:${LIME};display:flex;align-items:center;justify-content:center">
           <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>${esc(p.dm.sent)}</div>`);
    dm = {kind: 'dm', at: p.dm.typingAt, grow: p.dm.at, box, dots, body, av: avatar({from: 'me'}, 0), CW, me: true};
    rows.push(dm);
  }
  try { await document.fonts.ready; } catch {}
  for (const r of rows) {
    if (r.kind === 'dm') { r.h0 = 72; r.w0 = 150; r.h1 = r.body.offsetHeight; r.w1 = r.CW; continue; }
    r.h = r.n.offsetHeight; r.w = r.n.offsetWidth;
  }

  // Hearts that rise through the frame at burstAt.
  const HEART = c => `<svg viewBox="0 0 24 22" width="100%" height="100%"><path d="M12 21C5 15.6 1 12 1 7a5.6 5.6 0 0 1 11-1.6A5.6 5.6 0 0 1 23 7c0 5-4 8.6-11 14z" fill="${c}"/></svg>`;
  const hearts = p.burstAt == null ? [] : Array.from({length: 30}, (_, i) => {
    const size = 70 + hash(i, 2) * 70, c = [VIOLET, LIME, WHITE, VIOLET][i % 4];
    return {n: h(root, 'a', {left: 0, top: 0, width: size, height: size * .92, zIndex: 30, opacity: 0}, HEART(c)), size, x: 80 + hash(i, 5) * 920,
      born: p.burstAt + hash(i, 7) * .55, speed: 1500 + hash(i, 9) * 900, sway: (hash(i, 11) - .5) * 160, rot: (hash(i, 13) - .5) * 40};
  });

  return {
    seek(t) {
      // heights as they grow in: a row takes its place over .35 s from its time, so the thread slides up as it grows
      const live = rows.filter(r => t >= r.at);
      const hOf = r => r.kind === 'dm' ? mix(r.h0, r.h1, expo(span(t, r.grow, .45))) : r.h;
      let total = 0;
      for (const r of live) total += hOf(r) * ease(span(t, r.at, .35)) + GAP * ease(span(t, r.at, .35));
      total = Math.max(0, total - GAP);
      let y = Math.min(p.cy - total / 2, p.bottom - total);
      for (const r of rows) {
        if (t < r.at) { set(r.n ?? r.box, {opacity: 0}); if (r.av) set(r.av, {opacity: 0}); continue; }
        const q = span(t, r.at, .35), k = ease(q), hh = hOf(r);
        const o = clamp(q * 3) * clamp((y + hh - p.top) / 120);                 // fades out as it leaves through the top band
        const lift = (1 - k) * 40, s = mix(.94, 1, back(q, 1.4));
        if (r.kind === 'label') {
          set(r.n, {opacity: o, transform: `translate(${540 - r.w / 2}px, ${y + lift}px) scale(${s})`});
        } else if (r.kind === 'msg') {
          const x = r.me ? RX - r.w : LX;
          set(r.n, {opacity: o, transformOrigin: r.me ? '100% 100%' : '0 100%', transform: `translate(${x}px, ${y + lift}px) scale(${s})`});
          set(r.av, {opacity: o, transform: `translate(${r.me ? RX + 18 : LX - AV - 18}px, ${y + lift}px) scale(${s})`});
        } else {
          const g = expo(span(t, r.grow, .45)), w = mix(r.w0, r.w1, g);
          set(r.box, {opacity: o, width: w, height: hh, transform: `translate(${RX - w}px, ${y + lift}px) scale(${s})`});
          const beat = n => .35 + .65 * (Math.floor(t * 6) % 3 === n);
          [...r.dots.children].forEach((d, n) => set(d, {opacity: beat(n)}));
          set(r.dots, {opacity: 1 - clamp(g * 3)});
          set(r.body, {opacity: clamp((g - .45) / .4)});
          set(r.av, {opacity: o, transform: `translate(${RX + 18}px, ${y + lift}px) scale(${s})`});
        }
        y += hh * k + GAP * k;
      }
      for (const ht of hearts) {
        const tau = t - ht.born;
        if (tau <= 0 || tau > 1.6) { set(ht.n, {opacity: 0}); continue; }
        const yy = 2000 - ht.speed * tau, xx = ht.x + Math.sin(tau * 5 + ht.x) * ht.sway * .5;
        set(ht.n, {opacity: clamp(tau * 6) * clamp((yy + 100) / 400), transform: `translate(${xx - ht.size / 2}px, ${yy}px) rotate(${ht.rot}deg) scale(${mix(.6, 1, back(clamp(tau * 3)))})`});
      }
    },
  };
}

import {scene, h, set, esc, pop, popStyle, span, ease, mix, clamp, url} from '../../kit.js';

// Auto-replies at work, full screen: a post card at the top, comments pop in under it one by one (each with its
// network's icon), an "Auto-reply" answer springs out under every comment, then a DM thread slides up from the
// bottom: typing dots, the automatic message, the person's thank-you. Times are seconds from the start of the shot.
export const meta = {duration: 4};
export const defaults = {
  mode: 'ink', postIcon: '', postName: 'posteahora', postLine: 'New post', logo: '', at: 0,
  comments: [
    {name: 'Maria', icon: '', color: '#ff8a65', text: 'How much is it?', at: .35},
    {name: 'Leo', icon: '', color: '#4fc3f7', text: 'Link please!', at: .8},
    {name: 'Ana', icon: '', color: '#e6f75a', text: 'Does it work on TikTok?', at: 1.25},
  ],
  reply: 'Sent you the details in DMs', replyDelay: .3,
  dm: {at: 2.3, name: 'Maria', icon: '', mine: "Hi Maria! Here's everything: posteahora.com", theirs: 'Thank you!', typing: .35, theirsAt: 1.0},
};

const C = 'translate(-50%,-50%)';

export function mount(el, props = defaults) {
  const p = {...defaults, ...props, dm: {...defaults.dm, ...props.dm}};
  const {root} = scene(el, p);
  const img = (src, s, r = '24%') => src ? `<img src="${esc(url(src))}" style="width:${s}px;height:${s}px;border-radius:${r};display:block;flex:none">` : '';
  const av = (c, letter, s) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:${c};flex:none;display:flex;align-items:center;justify-content:center;font:700 ${s * .44}px/1 Akt;color:#14161c">${esc(letter)}</div>`;

  const stack = h(root, 'a', {left: 90, right: 90, top: 420});
  // the post
  const post = h(stack, '', {display: 'flex', alignItems: 'center', gap: 24, padding: 26, borderRadius: 36, background: '#fff', marginBottom: 34});
  post.innerHTML = `${p.logo ? img(p.logo, 104, '26px') : ''}<div style="flex:1"><div style="font:700 38px/1 Akt;color:#14161c">${esc(p.postName)}</div>
    <div style="font:500 30px/1 Akt;color:#66666c;margin-top:12px">${esc(p.postLine)}</div></div>${img(p.postIcon, 64)}`;
  // comments + their auto-replies
  const rows = p.comments.map(c => {
    const com = h(stack, '', {display: 'flex', alignItems: 'center', gap: 22, padding: '22px 26px', borderRadius: 32, background: '#fff', marginBottom: 14});
    com.innerHTML = `${av(c.color, c.name[0], 78)}<div style="flex:1;min-width:0"><div style="font:600 27px/1 Akt;color:#66666c">${esc(c.name)}</div>
      <div style="font:600 38px/1.1 Akt;color:#14161c;margin-top:10px;white-space:nowrap">${esc(c.text)}</div></div>${img(c.icon, 58)}`;
    const rep = h(stack, '', {display: 'flex', alignItems: 'center', gap: 16, marginLeft: 100, marginBottom: 30, transformOrigin: '0 50%'});
    rep.innerHTML = `<div style="display:flex;align-items:center;gap:14px;padding:18px 26px;border-radius:30px;background:#824cff;color:#fff;font:600 32px/1 Akt;white-space:nowrap">
      <span style="padding:8px 14px;border-radius:999px;background:#e6f75a;color:#14161c;font:700 22px/1 Akt">Auto-reply</span>${esc(p.reply)}</div>`;
    return {c, com, rep};
  });
  // the DM thread
  const d = p.dm;
  const dm = h(root, 'a', {left: 60, right: 60, top: 1080, height: 760, borderRadius: 48, background: '#fff', overflow: 'hidden'});
  const head = h(dm, 'a', {left: 0, right: 0, top: 0, height: 140, display: 'flex', alignItems: 'center', gap: 22, padding: '0 36px', borderBottom: '2px solid #e6e8ee'});
  head.innerHTML = `${av(p.comments[0]?.color ?? '#ff8a65', d.name[0], 84)}<div style="flex:1"><div style="font:700 38px/1 Akt;color:#14161c">${esc(d.name)}</div>
    <div style="font:500 26px/1 Akt;color:#66666c;margin-top:10px">Direct message</div></div>${img(d.icon, 62)}`;
  const dots = h(dm, 'a', {right: 40, top: 200, display: 'flex', gap: 12, padding: '26px 30px', borderRadius: 34, background: '#824cff'});
  const dot = [0, 1, 2].map(() => h(dots, '', {width: 18, height: 18, borderRadius: '50%', background: '#fff'}));
  const mine = h(dm, 'a', {right: 40, top: 200, maxWidth: 760, padding: '28px 34px', borderRadius: '38px 38px 12px 38px', background: '#824cff',
    color: '#fff', font: '600 40px/1.25 Akt', transformOrigin: '100% 100%'}, esc(d.mine));
  const sent = h(dm, 'a', {right: 48, top: 0, font: '600 24px/1 Akt', color: '#66666c'}, 'Sent automatically');
  const theirs = h(dm, 'a', {left: 40, top: 0, padding: '26px 32px', borderRadius: '38px 38px 38px 12px', background: '#eef0f4',
    color: '#14161c', font: '600 40px/1.2 Akt', transformOrigin: '0 100%'}, esc(d.theirs));

  return {
    seek(t) {
      t -= p.at;
      set(post, popStyle(pop(t, 0, {d: .45, from: .85, rise: 50})));
      for (const r of rows) {
        set(r.com, popStyle(pop(t, r.c.at, {d: .42, from: .6, rise: 50, blur: 6})));
        const q = pop(t, r.c.at + p.replyDelay, {d: .42, from: .3, rise: 0, blur: 0});
        set(r.rep, {opacity: q.o, transform: `scale(${q.s.toFixed(3)})`});
      }
      // the DM slides up and the comments step back
      const s = ease(span(t, d.at, .5));
      set(stack, {transform: `scale(${mix(1, .96, s).toFixed(3)})`, opacity: mix(1, .6, s), transformOrigin: '50% 0'});
      set(dm, {transform: `translateY(${((1 - s) * 900).toFixed(1)}px)`, opacity: clamp(s * 3)});
      const typeEnd = d.at + .5 + d.typing;
      const typing = t > d.at + .45 && t < typeEnd;
      set(dots, {opacity: typing ? 1 : 0});
      dot.forEach((n, i) => set(n, {transform: `translateY(${(Math.sin(t * 14 - i * .9) * -7).toFixed(1)}px)`}));
      const mq = pop(t, typeEnd, {d: .4, from: .5, rise: 0, blur: 0});
      set(mine, {opacity: mq.o, transform: `scale(${mq.s.toFixed(3)})`});
      const mh = mine.offsetHeight || 180;
      set(sent, {top: 200 + mh + 18, opacity: clamp((t - typeEnd - .3) * 4)});
      const tq = pop(t, typeEnd + d.theirsAt, {d: .4, from: .5, rise: 0, blur: 0});
      set(theirs, {top: 200 + mh + 74, opacity: tq.o, transform: `scale(${tq.s.toFixed(3)})`});
    },
  };
}

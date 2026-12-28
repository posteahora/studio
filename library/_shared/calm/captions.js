// The ways the caption styles of the restrained themes move. A theme's captions/styles.js says how a style looks and picks a way here:
//
//   ...said({face, adv, holder, on, mark})   the phrase in one or two rows, the word being said marked
//   ...point({...})                          the main word large, the others small beside it
//   ...single({...})                         one word at a time
//
// Nothing jumps: things rise, open or fill. Two rows at most, and `fit` keeps one word from taking the whole width.
import {tx, n3, run, clamp, nowAt, rows, fit, begun, aroundKey} from '../caption-tools.js';

export const M = 'var(--c-main)', D = 'var(--c-dark)', L = 'var(--c-light)', S = 'var(--c-second)';
/** A soft shade under white letters that stand on the picture itself. */
export const SHADE = 'text-shadow:0 .03em .1em rgba(0,0,0,.55),0 0 .5em rgba(0,0,0,.5),0 0 1.1em rgba(0,0,0,.35)';
export const mix = (a, share, b) => `color-mix(in srgb,${a} ${share}%,${b})`;
const BOX = 'bottom:27%;white-space:nowrap', part = (t, a, d) => { const x = clamp((t - a) / d); return x * x * (3 - 2 * x); };
/** How a phrase comes on: `k` runs from 0 to 1. */
const COME = {rise: k => `opacity:${n3(k)};transform:translateY(${n3((1 - k) * .5)}em)`, open: k => `clip-path:inset(-20% ${n3((1 - k) * 100)}% -20% -5%)`, wide: k => `clip-path:inset(-20% calc(${n3((1 - k) * 100)}% - ${n3(k * 100)}cqw) -20% -100cqw)`, up: k => `clip-path:inset(${n3((1 - k) * 100)}% -5% -5% -5%)`, fade: k => `opacity:${n3(k)}`, none: () => ''};
/** A strip from edge to edge of the frame behind a plate. It is painted outside the plate's own box, so the player, which
 *  keeps what a caption draws inside the safe zone, sets the words there and does not make them small to fit the strip. */
export const wide = colour => `border-image:linear-gradient(${colour},${colour}) fill 0/0/0 100cqw`;
/** How far the voice has come in a phrase, 0 to 1. */
const far = (p, t) => { const a = p.words[0].start, b = p.words.at(-1).end ?? p.words.at(-1).start + .3; return clamp((t - a) / Math.max(.1, b - a)); };
const plain = html => html ?? '';

/**
 * The phrase in one or two rows.
 *   face     css of the letters                          adv, size, room, most   how wide a letter is, how large, the room of a row, its letters
 *   holder   css of the plate under the whole phrase     row, second  css of every row, of the second one
 *   word, on, off, wait   css of a word, the one being said, those already said, those still to come
 *   mark     css of a mark behind or under the word; `grow` the way it draws itself: 'x', 'y' or 'pop'; `stay` leaves it on the words already said
 *   words    how each word comes: 'here' (all stand there, waiting), 'fade', 'rise'
 *   come     how the plate comes: 'rise', 'open', 'wide' (a strip of `wide`), 'up', 'fade'; `strips` lets every row come by itself
 *   before, after   marks round the phrase: (p, t, {far, now}) => html
 */
export function said({face, adv = .52, size = 6, room = 66, most = 15, holder = '', row = '', second = '', word = '', on = '', off = '', wait = 'opacity:.38', mark = '', grow = 'x', stay = false, words = 'here', come = 'rise', strips = false, before, after, more = '', gap = ' '}) {
  const css = `&{${BOX};${face}}& .p{width:max-content;margin:0 auto;position:relative;isolation:isolate;${holder}}& .r{display:block;position:relative;isolation:isolate;${row}}& .r1{${second}}& .w{display:inline-block;position:relative;${word}}& .q{${words === 'here' ? wait : ''}}& .off{${off}}& .on{${on}}& i{position:absolute;z-index:-1;${mark}}${more}`;
  const render = (p, t) => {
    const all = rows(p.words, most), [list, space] = strips ? begun(all, t, 1.5) : [all, ''], now = nowAt(p.words, t), k = run(p.start, t, .3), facts = {far: far(p, t), now, k};
    const one = w => {
      const i = p.words.indexOf(w), q = run(w.start, t, .22), lit = mark && (i === now || stay && i < now);
      const m = lit ? `<i style="${grow === 'pop' ? `transform:scale(${n3(q)})` : grow === 'y' ? `transform:scaleY(${n3(q)});transform-origin:50% 100%` : `transform:scaleX(${n3(q)});transform-origin:0 50%`}"></i>` : '';
      return `<span class="w ${i === now ? 'on' : i > now ? 'q' : 'off'}"${words === 'here' ? '' : ` style="${words === 'rise' ? COME.rise(q) : COME.fade(q)}"`}>${m}${tx(w)}</span>`;
    };
    return `<div class="p" style="font-size:${fit(all, size, adv, room)}cqw;${space};${strips ? '' : COME[come](k)}">${plain(before?.(p, t, facts))}${list.map((r, n) => `<span class="r r${n}"${strips ? ` style="${COME[come](run(r[0].start, t, .3))}"` : ''}>${r.map(one).join(gap)}</span>`).join('')}${plain(after?.(p, t, facts))}</div>`;
  };
  return {css, render};
}

/** The main word of the phrase large, the others small over or beside it. `face` and `adv` are of the small words, `big` and `wide` of the large one. */
export function point({face, adv = .5, size = 4.9, big, wide = .55, large = 10.5, small = '', main = '', mark = '', grow = 'x', come = 'rise', more = ''}) {
  const css = `&{${BOX}}& .s{${face};display:block;width:max-content;margin:0 auto;${small}}& .m{${big};display:block;width:max-content;margin:0 auto;position:relative;isolation:isolate;${main}}& small{font-size:.5em}& i{position:absolute;z-index:-1;${mark}}& .h{opacity:0}${more}`;
  const render = (p, t) => {
    const say = list => list.map(w => `<span style="opacity:${n3(run(w.start, t, .2))}">${tx(w)}</span>`).join(' ');
    return `<div>${aroundKey(p, list => `<span class="s" style="font-size:${fit([list], size, adv, 62)}cqw;${COME.fade(run(list[0].start, t, .2))}">${say(list)}</span>`, (m, after) => {
      const q = run(m.start, t, .32); return `<span class="m" style="font-size:${fit([[m, ...after]], large, wide, 60)}cqw;${COME[come](q)}">${mark ? `<i style="transform:scale${grow === 'pop' ? '' : 'X'}(${n3(part(t, m.start + .1, .35))});transform-origin:${grow === 'pop' ? '50% 50%' : '0 50%'}"></i>` : ''}${tx(m)}${after.length ? ` <small>${say(after)}</small>` : ''}</span>`;
    })}</div>`;
  };
  return {css, render};
}

/** One word at a time, in one place. */
export function single({face, adv = .55, size = 9.4, holder = '', mark = '', grow = 'x', come = 'rise', before, more = ''}) {
  const css = `&{${BOX};${face}}& .p{width:max-content;margin:0 auto;position:relative;isolation:isolate;${holder}}& i{position:absolute;z-index:-1;${mark}}${more}`;
  const render = (p, t) => {
    const now = Math.max(0, nowAt(p.words, t)), w = p.words[now], q = run(w.start, t, .22), facts = {far: far(p, t), now, k: q};
    return `<div class="p" style="font-size:${fit([[w]], size, adv, 58)}cqw;${COME[come](q)}">${plain(before?.(p, t, facts))}${mark ? `<i style="transform:scale${grow === 'pop' ? '' : 'X'}(${n3(q)});transform-origin:${grow === 'pop' ? '50% 50%' : '0 50%'}"></i>` : ''}${tx(w)}</div>`;
  };
  return {css, render};
}

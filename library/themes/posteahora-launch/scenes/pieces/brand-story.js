import {scene, h, set, esc, popIn, pop, popStyle, tick, comma, span, mix, ease, back, hash, clamp, url} from '../../kit.js';

// One continuous brand scene in three steps, all on the same screen:
//   1. the logo tile and the name pop in (an optional chip under them, "5 months on AppSumo");
//   2. at `shrinkAt` the logo shrinks and rises, and a counter under it ticks up to `value` ("17,000 posts published");
//   3. at `splitAt` the counter shrinks and rises too, two arrows draw out of it, and two results pop where they land:
//      on the left `views` (network tiles burst out of it), on the right `likes` (hearts fountain out of it).
// Times are seconds from the start of the shot.
export const meta = {duration: 12};
export const defaults = {
  mode: 'light', logo: '', tileBg: '', name: 'PosteAhora', sub: '', subIcon: '', subAt: 1.2, popAt: 0,
  shrinkAt: 4.8, label: 'POSTS PUBLISHED', value: 17000, countAt: 5.1, countFor: 1.4,
  splitAt: 8.2,
  views: {value: 7, suffix: 'M', label: 'VIEWS', at: 8.5, cardsAt: 9.1},
  likes: {value: 240, suffix: 'K', label: 'LIKES', at: 10.2, heartsAt: 10.5},
  icons: [],
};

const HEART = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const CX = 540, LX = 300, RX = 780, RY = 1060;

export function mount(el, props = defaults) {
  const p = {...defaults, ...props, views: {...defaults.views, ...props.views}, likes: {...defaults.likes, ...props.likes}};
  const {root, M} = scene(el, p);
  const ink = M.fieldInk, dim = M.fieldDim, onViolet = p.mode === 'violet', accent = onViolet ? '#e6f75a' : '#824cff', pink = '#ff5da2';
  const C = 'translate(-50%,-50%)';

  // ---- step 1: logo + name (+ chip)
  const tile = h(root, 'c', {left: CX, top: 0, width: 300, height: 300, borderRadius: 300 * .235, overflow: 'hidden', background: p.tileBg || (onViolet ? '#14161c' : '#824cff')},
    p.logo ? `<img src="${esc(url(p.logo))}" style="${p.tileBg ? "width:62%;height:62%;margin:19%;object-fit:contain" : "width:100%;height:100%;object-fit:cover"};display:block">` : '');
  const name = h(root, 'c', {left: CX, top: 0, font: '800 84px/1 Akt', letterSpacing: '-.02em', color: ink, whiteSpace: 'nowrap'}, esc(p.name));
  const sub = p.sub ? h(root, 'c', {left: CX, top: 1090, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 34px', borderRadius: 999, background: '#fff', color: '#14161c', font: '700 40px/1 Akt', whiteSpace: 'nowrap'}, `${p.subIcon ? `<img src="${esc(url(p.subIcon))}" style="height:46px;display:block">` : ''}${esc(p.sub)}`) : null;

  // ---- step 2: counter
  const label = h(root, 'c', {left: CX, top: 0, font: '600 28px/1 Akt', letterSpacing: '.32em', color: dim, whiteSpace: 'nowrap'}, esc(p.label));
  const num = h(root, 'c', {left: CX, top: 0, font: '800 210px/1 Akt', letterSpacing: '-.045em', color: ink, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'});

  // ---- step 3: arrows, two results, tiles and hearts
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', 1080); svg.setAttribute('height', 1920); svg.setAttribute('viewBox', '0 0 1080 1920');
  Object.assign(svg.style, {position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'});
  root.append(svg);
  const arrow = (d, head) => {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', d); path.setAttribute('fill', 'none'); path.setAttribute('stroke', accent);
    path.setAttribute('stroke-width', 9); path.setAttribute('stroke-linecap', 'round');
    const tip = document.createElementNS(svgNS, 'path');
    tip.setAttribute('d', head); tip.setAttribute('fill', 'none'); tip.setAttribute('stroke', accent);
    tip.setAttribute('stroke-width', 9); tip.setAttribute('stroke-linecap', 'round'); tip.setAttribute('stroke-linejoin', 'round');
    svg.append(path, tip);
    const len = path.getTotalLength?.() || 300;
    path.style.strokeDasharray = `${len}`;
    return {path, tip, len};
  };
  const aL = arrow('M470 820 C 420 860, 340 880, 318 938', 'M290 912 L318 944 L346 914');
  const aR = arrow('M610 820 C 660 860, 740 880, 762 938', 'M734 914 L762 944 L790 912');

  const result = (x, r) => {
    const n = h(root, 'c', {left: x, top: RY, font: '800 150px/1 Akt', letterSpacing: '-.045em', color: ink, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', zIndex: 3});
    const l = h(root, 'c', {left: x, top: RY + 104, font: '600 26px/1 Akt', letterSpacing: '.32em', color: dim, whiteSpace: 'nowrap', zIndex: 3}, esc(r.label));
    return {n, l};
  };
  const V = result(LX, p.views), L = result(RX, p.likes);

  // Network tiles burst out of the views number into two even rows under it (left half of the frame).
  const spots = [[110, 1290], [230, 1290], [350, 1290], [470, 1290], [170, 1410], [290, 1410], [410, 1410]];      // two tidy rows under the views
  const tiles = p.icons.slice(0, spots.length).map((src, i) => ({
    i, to: spots[i], rot: 0, size: 100,
    n: h(root, 'c', {left: LX, top: RY, width: 100, height: 100, zIndex: 2}, `<img src="${esc(url(src))}" style="width:100%;height:100%;display:block;border-radius:24%">`),
  }));

  // Hearts fountain out of the likes number: each one is born, flies up and out, falls a little and fades.
  const HN = 46, hearts = Array.from({length: HN}, (_, i) => ({
    i, born: i * .075, life: 1.25 + hash(i, 7) * .4, vx: (hash(i, 8) - .5) * 620, vy: 820 + hash(i, 9) * 360,
    size: 34 + hash(i, 10) * 30, spin: (hash(i, 11) - .5) * 120, col: hash(i, 12) < .78 ? pink : accent,
    n: h(root, 'c', {left: 0, top: 0, width: 60, height: 60, zIndex: 1, opacity: 0},
      `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${HEART}" fill="${hash(i, 12) < .78 ? pink : accent}"/></svg>`),
  }));

  return {
    seek(t) {
      // step 1 → 2 → 3 positions, eased
      const s2 = ease(span(t, p.shrinkAt, .6)), s3 = ease(span(t, p.splitAt, .6));
      const tileSize = mix(mix(300, 170, s2), 130, s3), tileY = mix(mix(740, 520, s2), 480, s3);
      const P = pop(t, p.popAt, {d: .55, from: .7, rise: 40, blur: 16});
      set(tile, {top: tileY, width: tileSize, height: tileSize, borderRadius: tileSize * .235, ...popStyle(P, C)});
      const nameSize = mix(mix(84, 54, s2), 44, s3), nameY = tileY + tileSize / 2 + mix(70, 46, s2);
      set(name, {top: nameY, fontSize: `${nameSize}px`, ...popStyle(pop(t, p.popAt + .2), C)});
      if (sub) { const q = pop(t, p.subAt); set(sub, {...popStyle(q, C), opacity: q.o * (1 - s2)}); }

      // counter
      const labelY = mix(790, 670, s3), numY = mix(910, 760, s3), numScale = mix(1, .6, s3);
      set(label, {top: labelY, ...popStyle(pop(t, p.countAt - .15), C)});
      const v = Math.round(tick(t, p.countAt, p.countFor, p.value));
      num.textContent = t < p.countAt ? '' : comma(v);
      const NP = pop(t, p.countAt, {d: .35, from: .9});
      set(num, {top: numY, opacity: NP.o, transform: `${C} translateY(${NP.y.toFixed(1)}px) scale(${(NP.s * numScale).toFixed(4)})`, filter: NP.blur > .3 ? `blur(${NP.blur.toFixed(1)}px)` : 'none'});

      // arrows draw out of the counter
      for (const [a, at] of [[aL, p.splitAt + .35], [aR, p.splitAt + .5]]) {
        const q = ease(span(t, at, .4));
        a.path.style.strokeDashoffset = `${a.len * (1 - q)}`;
        a.path.style.opacity = q > 0 ? 1 : 0;
        const tq = span(t, at + .32, .18);
        a.tip.style.opacity = tq; a.tip.style.transform = `scale(${mix(.6, 1, back(tq))})`; a.tip.style.transformOrigin = '50% 100%'; a.tip.style.transformBox = 'fill-box';
      }

      // the two results pop with a jump
      for (const [R, r, x] of [[V, p.views, LX], [L, p.likes, RX]]) {
        const q = pop(t, r.at, {d: .5, from: .4, rise: 70, blur: 10});
        const val = Math.round(tick(t, r.at, .55, r.value));
        R.n.innerHTML = t < r.at ? '' : `${comma(val)}<span style="color:${accent}">${esc(r.suffix)}</span>`;
        set(R.n, popStyle(q, C)); set(R.l, popStyle(pop(t, r.at + .15), C));
      }

      // network tiles burst out of the views number
      for (const c of tiles) {
        const at = p.views.cardsAt + c.i * .07, q = span(t, at, .5), b = back(q, 2);
        const fl = Math.sin((t - at) * 2.4 + c.i) * 6 * clamp((t - at - .5) * 2);
        const x = mix(LX, c.to[0], ease(q)), y = mix(RY, c.to[1], ease(q)) + fl;
        set(c.n, {left: x, top: y, width: c.size, height: c.size, opacity: clamp(q * 4),
          transform: `${C} rotate(${(c.rot * b).toFixed(1)}deg) scale(${mix(.2, 1, b).toFixed(3)})`});
      }

      // hearts fountain out of the likes number
      for (const ht of hearts) {
        const tau = t - p.likes.heartsAt - ht.born;
        if (tau < 0 || tau > ht.life) { set(ht.n, {opacity: 0}); continue; }
        const x = RX + ht.vx * tau, y = RY - 30 - ht.vy * tau + 520 * tau * tau;
        const life = tau / ht.life, o = clamp(tau * 8) * (1 - clamp((life - .7) / .3));
        set(ht.n, {left: x, top: y, width: ht.size, height: ht.size, opacity: o,
          transform: `${C} rotate(${(ht.spin * tau).toFixed(1)}deg) scale(${mix(.4, 1, back(clamp(tau * 3))).toFixed(3)})`});
      }
    },
  };
}

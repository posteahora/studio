import {scene, h, set, esc, span, mix, ease, back, clamp, hash} from '../../kit.js';

// Feedback cards (a "Bug" or "Feature" badge and one request) burst out round the speaker and fly apart: each pops in
// at the middle of its lane and shoots out to the left or the right edge, the next one the other way. The lanes never
// touch the face: two run under the chin and one over the head, all measured from the face box (props.locate) plus
// FACE_GAP on every frame, and none crosses the caption band. Transparent over the footage; times from the shot start.
export const meta = {duration: 4};
export const defaults = {
  mode: 'light', at: 0, step: .32, travel: 1.7,
  cards: [
    {tag: 'Bug', text: 'TikTok post stuck'},
    {tag: 'Feature', text: 'Auto-replies'},
    {tag: 'Bug', text: 'Wrong time zone'},
    {tag: 'Feature', text: 'Invite my team'},
    {tag: 'Feature', text: 'Reports as PDF'},
    {tag: 'Bug', text: 'Reel failed'},
  ],
};

const TONE = {
  Bug: {bg: '#14161c', ink: '#e6f75a', dot: '#e6f75a'},
  Feature: {bg: '#824cff', ink: '#ffffff', dot: '#ffffff'},
};
const FACE_GAP = 56, TOP = 120, BOTTOM = 1400, LANE_GAP = 26;   // captions sit below BOTTOM

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const {root} = scene(el, {mode: p.mode, clear: true, ambient: false});
  const cards = p.cards.map((c, i) => {
    const tone = TONE[c.tag] ?? TONE.Feature;
    const n = h(root, 'a', {left: 0, top: 0, display: 'flex', alignItems: 'center', gap: 16, padding: '16px 26px 16px 16px',
      borderRadius: 26, background: '#ffffff', whiteSpace: 'nowrap', transformOrigin: '50% 50%', willChange: 'transform', opacity: 0});
    h(n, '', {display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', borderRadius: 999, background: tone.bg,
      color: tone.ink, font: '700 24px/1 Akt', letterSpacing: '.01em'},
      `<span style="width:11px;height:11px;border-radius:50%;background:${tone.dot};display:inline-block"></span>${esc(c.tag)}`);
    h(n, '', {font: '600 32px/1.1 Akt', color: '#14161c', letterSpacing: '-.01em'}, esc(c.text));
    return {n, i, born: p.at + i * p.step, dir: i % 2 ? 1 : -1, tilt: (hash(i, 4) - .5) * 8};
  });
  const face = t => {
    const b = p.locate ? p.locate((p.origin ?? 0) + t) : {x: .3, y: .25, w: .4, h: .3};
    return {t: b.y * 1920, b: (b.y + b.h) * 1920};
  };
  return {
    seek(t) {
      const f = face(t);
      for (const c of cards) {
        const s = (t - c.born) / p.travel;
        if (s <= 0 || s >= 1) { set(c.n, {opacity: 0}); continue; }
        const w = c.n.offsetWidth, hh = c.n.offsetHeight / 2;
        // Lanes from the face box: under the chin (two) and over the head (one, only where there is room).
        const below1 = f.b + FACE_GAP + hh, below2 = below1 + 2 * hh + LANE_GAP, above = f.t - FACE_GAP - hh;
        const lanes = [below1, below2, above].filter((y, k) => k < 2 ? y + hh <= BOTTOM : y - hh >= TOP);
        if (!lanes.length) { set(c.n, {opacity: 0}); continue; }
        const y = lanes[c.i % lanes.length];
        // Pop in at the middle, hold a moment, then fly out past the frame edge on its side.
        const fly = ease(clamp((s - .18) / .82));
        const x = mix(540, 540 + c.dir * (540 + w / 2 + 40), fly);
        const sc = mix(.6, 1, back(clamp(s * 6)));
        set(c.n, {opacity: clamp(s * 8),
          transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%,-50%) rotate(${(c.tilt * fly).toFixed(2)}deg) scale(${sc.toFixed(3)})`});
      }
    },
  };
}

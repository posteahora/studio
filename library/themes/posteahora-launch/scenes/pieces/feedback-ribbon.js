import {scene, h, set, esc, span, mix, ease, back, clamp, hash} from '../../kit.js';

// A serpentine of feedback cards winding up round the speaker: each card (a "Bug" or a "Feature" badge and one
// request) rises from the bottom along an S-curve that loops round the person, passing behind them on the far side
// of each bend and in front on the near side. Made for "behind": "around": the storyboard plays it twice, the far
// half with part "back" (behind the person) and the near half with part "front". Transparent over the footage.
// Times are seconds from the start of the shot.
export const meta = {duration: 4};
export const defaults = {
  mode: 'light', part: 'all', at: 0, step: .3, travel: 3.2, loops: 1.25, amp: 330, top: 440, bottom: 2060,
  cards: [
    {tag: 'Bug', text: 'TikTok post stuck in the queue'},
    {tag: 'Feature', text: 'Auto-reply to comments'},
    {tag: 'Bug', text: 'Wrong time zone in the calendar'},
    {tag: 'Feature', text: 'Invite my team'},
    {tag: 'Feature', text: 'Reports as PDF'},
    {tag: 'Bug', text: 'Reel failed on Instagram'},
    {tag: 'Feature', text: 'Use my own X API key'},
    {tag: 'Feature', text: 'Connect Claude'},
  ],
};

const TONE = {
  Bug: {bg: '#14161c', ink: '#e6f75a', dot: '#e6f75a'},
  Feature: {bg: '#824cff', ink: '#ffffff', dot: '#ffffff'},
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const {root} = scene(el, {mode: p.mode, clear: true, ambient: false});
  const cards = p.cards.map((c, i) => {
    const tone = TONE[c.tag] ?? TONE.Feature;
    const n = h(root, 'a', {left: 0, top: 0, display: 'flex', alignItems: 'center', gap: 18, padding: '20px 30px 20px 20px',
      borderRadius: 30, background: '#ffffff', whiteSpace: 'nowrap', transformOrigin: '50% 50%', willChange: 'transform'});
    h(n, '', {display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderRadius: 999, background: tone.bg,
      color: tone.ink, font: '700 26px/1 Akt', letterSpacing: '.01em'},
      `<span style="width:12px;height:12px;border-radius:50%;background:${tone.dot};display:inline-block"></span>${esc(c.tag)}`);
    h(n, '', {font: '600 34px/1.1 Akt', color: '#14161c', letterSpacing: '-.01em'}, esc(c.text));
    return {n, i, born: p.at + i * p.step, tilt: (hash(i, 4) - .5) * 6};
  });
  // Path: s 0→1 goes from below the frame up to `top` (clear of a caption bar), swinging left↔right round the person;
  // a card fades out over the last stretch, so it never reaches the top band.
  const pos = s => {
    const ph = 2 * Math.PI * p.loops * s - Math.PI / 2;
    return {x: 540 + p.amp * Math.sin(ph), y: mix(p.bottom, p.top, s), z: Math.cos(ph), dx: Math.cos(ph)};
  };
  // Nothing in front may touch the face: a front card fades out before it comes within FACE_GAP of the face box,
  // and back in once clear (a card behind the person is hidden by the person, so it may pass behind the head).
  const FACE_GAP = 56;
  const face = t => { const b = p.locate ? p.locate((p.origin ?? 0) + t) : null; return b && {l: b.x * 1080 - FACE_GAP, r: (b.x + b.w) * 1080 + FACE_GAP, t: b.y * 1920 - FACE_GAP, b: (b.y + b.h) * 1920 + FACE_GAP}; };
  const CAPTIONS = {l: 100, r: 980, t: 1400, b: 1640};   // the caption plate's band (bottom 18%), plus a gap: cards never cross it
  const clearance = (f, x, y, hw, hh) => !f ? 1 : clamp(Math.max(f.l - (x + hw), (x - hw) - f.r, f.t - (y + hh), (y - hh) - f.b) / 40);
  return {
    seek(t) {
      const f = face(t);
      for (const c of cards) {
        const s = (t - c.born) / p.travel;
        if (s <= 0 || s >= 1) { set(c.n, {opacity: 0}); continue; }
        const P = pos(ease(s) * .35 + s * .65);
        const front = P.z >= 0;
        const show = p.part === 'all' || (p.part === 'front') === front;
        const sc = mix(.82, 1.06, (P.z + 1) / 2) * mix(.6, 1, back(clamp(s * 6)));
        const fade = clamp((1 - s) / .14);
        const hw = c.n.offsetWidth * sc / 2, hh = c.n.offsetHeight * sc / 2;
        const away = Math.min(front ? clearance(f, P.x, P.y, hw, hh) : 1, clearance(CAPTIONS, P.x, P.y, hw, hh));
        set(c.n, {opacity: show ? fade * away : 0,
          transform: `translate(${P.x.toFixed(1)}px, ${P.y.toFixed(1)}px) translate(-50%,-50%) rotate(${(c.tilt + P.dx * -7).toFixed(2)}deg) scale(${sc.toFixed(3)})`});
      }
    },
  };
}

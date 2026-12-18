import {scene, h, set, esc, span, ease, back, mix, clamp} from '../../kit.js';

// Huge words behind the speaker's head: each line slams in letter by letter (a drop with overshoot), a lime bar
// draws under the last line. Transparent over the footage; made for "behind": "person", so the head cuts through
// the type. Placed on the face (props.locate): `dy` moves the block up from the face centre, in frame pixels.
export const meta = {duration: 3};
export const defaults = {mode: 'light', lines: ['THANK', 'YOU'], at: 0, step: .045, size: 250, dy: -60, color: '#ffffff', accent: '#e6f75a', bar: true};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const {root} = scene(el, {mode: p.mode, clear: true, ambient: false});
  const block = h(root, 'a', {left: 540, top: 0, transform: 'translate(-50%,-50%)', textAlign: 'center'});
  let k = 0;
  const letters = [], rows = p.lines.map((line, r) => {
    const row = h(block, '', {font: `800 ${p.size}px/.86 Akt`, letterSpacing: '-.04em', color: p.color, whiteSpace: 'nowrap'});
    for (const ch of line) {
      const s = h(row, '', {display: 'inline-block', willChange: 'transform'}, ch === ' ' ? '&nbsp;' : esc(ch));
      letters.push({s, at: p.at + k++ * p.step + r * .12});
    }
    return row;
  });
  const bar = p.bar ? h(block, '', {height: 26, borderRadius: 13, background: p.accent, margin: '22px auto 0', width: 0}) : null;
  const barAt = p.at + k * p.step + .1;
  return {
    seek(t) {
      const b = p.locate ? p.locate((p.origin ?? 0) + t) : {x: .3, y: .25, w: .4, h: .25};
      set(block, {top: (b.y + b.h / 2) * 1920 + p.dy});
      for (const L of letters) {
        const q = span(t, L.at, .32);
        set(L.s, {opacity: clamp(q * 4), transform: `translateY(${((1 - back(q, 2.2)) * -140).toFixed(1)}px) scale(${mix(1.5, 1, ease(q)).toFixed(3)})`});
      }
      if (bar) set(bar, {width: `${(ease(span(t, barAt, .35)) * 86).toFixed(1)}%`});
    },
  };
}

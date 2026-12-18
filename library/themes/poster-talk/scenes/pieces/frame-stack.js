import {stage, h, set, esc, span, ease, io, mix, clamp, out, tone, F} from '../../kit.js';

// A tunnel of thin outline frames turned slightly to the side, coming towards the camera one after another, each with
// a small label at its top corner; the nearest holds a big word. Made for "behind": "person": the speaker stands in
// front of the stack, like a layer in an edit timeline.
export const meta = {duration: 3};
export const defaults = {
  word: 'ANIMATION', labels: ['titles', 'captions', 'cuts', 'colour', 'sound'], color: 'red', line: 'white',
  y: 820, frameW: 640, frameH: 900, depth: 260, turn: 16, at: 0,
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const scene = h(root, '', {left: 540, top: p.y, width: 0, height: 0, perspective: '1400px'});
  const world = h(scene, '', {left: 0, top: 0, transformStyle: 'preserve-3d', transform: `rotateY(${p.turn}deg)`});
  const lineColour = tone(p.line);
  const frames = p.labels.map((label, i) => {
    const f = h(world, '', {left: -p.frameW / 2, top: -p.frameH / 2, width: p.frameW, height: p.frameH, border: `3px solid ${lineColour}`, borderRadius: 10});
    h(f, '', {left: 18, top: 14, font: `500 26px/1 ${F.ui}`, letterSpacing: '.08em', color: lineColour}, esc(label));
    return f;
  });
  const word = String(p.word).toUpperCase();
  const front = h(world, '', {left: -p.frameW / 2, top: -90, width: p.frameW, textAlign: 'center', font: `900 170px/.86 ${F.cond}`, color: tone(p.color), whiteSpace: 'nowrap'}, esc(word));
  return {
    seek(t) {
      const o = out(p, t);
      const travel = io(span(t, p.at, 1.4));
      frames.forEach((f, i) => {
        const z = -(frames.length - 1 - i) * p.depth + travel * p.depth * 1.6 - p.depth * 1.6;
        const q = ease(span(t, p.at + i * .1, .4));
        set(f, {transform: `translateZ(${z.toFixed(1)}px)`, opacity: (q * mix(.35, 1, i / Math.max(1, frames.length - 1)) * (1 - o)).toFixed(3)});
      });
      const q = span(t, p.at + .55, .3);
      set(front, {opacity: clamp(q * 3) * (1 - o), transform: `translateZ(${(travel * p.depth * 1.6 - p.depth * 1.6 + 20).toFixed(1)}px) scale(${mix(1.3, 1, ease(q)).toFixed(3)})`,
        filter: q < 1 ? `blur(${((1 - ease(q)) * 14).toFixed(1)}px)` : 'none'});
    },
  };
}

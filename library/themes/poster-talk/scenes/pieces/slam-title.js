import {stage, h, set, esc, span, ease, mix, clamp, fit, face, out, tone, F} from '../../kit.js';

// Poster capitals: one to three lines of huge condensed type in one hot colour, each line slamming in from a larger,
// blurred size, an optional small kicker line above. Transparent over the footage; made for "behind": "person", so
// the head cuts through the type. The block sits on the face (props.locate) moved by `dy`, or at a fixed `y`.
export const meta = {duration: 2.4};
export const defaults = {
  kicker: '', lines: ['I DID NOT', 'EDIT THIS'], color: 'red', kickerColor: '', at: 0, step: .12,
  size: 300, width: 980, y: null, dy: -40, align: 'center',
};

export function mount(el, props = defaults) {
  const p = {...defaults, ...props};
  const root = stage(el);
  const colour = tone(p.color);
  const block = h(root, '', {left: 540, top: 0, width: p.width, transform: 'translate(-50%,-50%)', textAlign: p.align});
  const rows = [];
  if (p.kicker) {
    const k = h(block, '', {position: 'relative', font: `800 ${Math.min(96, p.size * .3)}px/1 ${F.cond}`, letterSpacing: '.01em',
      color: tone(p.kickerColor || p.color), textTransform: 'uppercase', marginBottom: Math.round(p.size * .1)}, esc(p.kicker));
    rows.push({n: k, at: p.at});
  }
  const lines = (Array.isArray(p.lines) ? p.lines : [p.lines]).map(l => typeof l === 'string' ? {text: l} : l);
  lines.forEach((line, i) => {
    const text = String(line.text ?? '').toUpperCase();
    const size = fit(text, p.width, line.size ?? p.size, F.cond, 900);
    const n = h(block, '', {position: 'relative', font: `900 ${size.toFixed(1)}px/.86 ${F.cond}`, color: line.color ? tone(line.color) : colour,
      whiteSpace: 'nowrap', willChange: 'transform,filter'}, esc(text));
    rows.push({n, at: p.at + (p.kicker ? .08 : 0) + i * p.step});
  });
  return {
    seek(t) {
      const f = face(p, t);
      set(block, {top: p.y ?? (f.y + f.h / 2) * 1920 + p.dy});
      const o = out(p, t);
      for (const r of rows) {
        const q = span(t, r.at, .26), e = ease(q);
        set(r.n, {opacity: clamp(q * 3) * (1 - o), transform: `scale(${mix(1.32, 1, e).toFixed(4)}) translateY(${(o * -30).toFixed(1)}px)`,
          filter: q < 1 || o > 0 ? `blur(${((1 - e) * 16 + o * 14).toFixed(1)}px)` : 'none'});
      }
    },
  };
}

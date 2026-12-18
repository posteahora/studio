import {C, F, FRAME, coastStage, poly, chamfer, tab, neon, span, easeOut, pop, presence} from '../../coast.js';

// A frame around the whole picture: a black page edge with cut corners and a thin light rim inside it,
// a title tab, an issue tag and a neon sign-off. The middle stays empty.
export const meta = {duration: 6, live: true};
export const defaults = {label: 'Neon Coast', issue: 'EP. 01', tag: 'Live from the coast', inset: 36, slant: 40};

export function mount(el, props = defaults) {
  const {root} = coastStage(el, {overlay: true}), {width: W, height: H} = FRAME, m = props.inset, s = props.slant;
  const inner = chamfer([[m, m], [W - m, m], [W - m, H - m], [m, H - m]], s * 1.4), border = root.append('g');
  border.append('path').attr('d', `M0 0H${W}V${H}H0Z${poly(inner)}`).attr('fill-rule', 'evenodd').attr('fill', C.ink);
  border.append('path').attr('d', poly(inner)).attr('fill', 'none').attr('stroke', C.paper).attr('stroke-width', 5).attr('stroke-linejoin', 'miter');
  const title = tab(root, 0, 0, props.label, {size: 46, fill: 'neon'}), issue = tab(root, 0, 0, props.issue, {size: 34, fill: 'aqua', color: C.edge});
  const sign = root.append('g').attr('transform', `translate(${W - m - 60} ${H - m - 70}) rotate(-3)`);
  neon(sign, 0, 0, props.tag, {size: 60, color: C.pink, anchor: 'end'});
  return {
    seek(t) {
      root.attr('opacity', presence(t, props.life));
      const q = easeOut(span(t, 0, .45)); border.attr('transform', `translate(540 960) scale(${1.12 - .12 * q}) translate(-540 -960)`).attr('opacity', span(t, 0, .2));
      title.g.attr('transform', `translate(${m + 34} ${m + 92}) rotate(-3) scale(${pop(t, .35)})`);
      issue.g.attr('transform', `translate(${W - m - 40 - issue.w} ${m + 70}) rotate(-2) scale(${pop(t, .5)})`);
      sign.attr('opacity', span(t, .7, .25));
    },
  };
}

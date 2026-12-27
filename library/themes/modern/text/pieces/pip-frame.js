import {C, F, stage, plate, label, up, span, snap, easeIn} from '../../kit.js';

// A slanted window over the picture with something to show in it: a document, a site, a chart, a product. It drives in
// from the side on a field of the main colour, with its name on a plate. Props: image, fit ('cover' fills
// the window from the top of the picture, 'contain' shows it whole; left out, whichever cuts nothing that matters), box {x, y, w, h} (shares of the frame: below the chin or
// above the head), label, caption (small, under it), fit, fill (without an image: 0 a see-through frame, 1 a dark card), life.
export const meta = {duration: 4, live: true};
export const defaults = {box: {x: .14, y: .612, w: .68, h: .15}, label: 'THE OFFER', caption: '', image: null, fit: null, fill: 1};

export async function mount(el, props = defaults) {
  const pic = new Image(); if (props.image) { pic.src = props.image; await pic.decode().catch(() => {}); }
  const st = stage(el, {mode: 'overlay'}), {W, H} = st, b = {...defaults.box, ...props.box}, x = b.x * W, y = b.y * H, w = b.w * W, h = b.h * H, lean = h * .22, from = x + w / 2 > W * .45 ? 1 : -1;
  // a picture of another shape than the window is shown whole: filling it would cut off a head or half the page
  const whole = props.fit ? props.fit === 'contain' : !(pic.naturalWidth / (pic.naturalHeight || 1) > w / h / 1.4);
  const shape = (dx, dy) => `${x + lean + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w - lean + dx},${y + h + dy} ${x + dx},${y + h + dy}`, back = st.root.append('g'), front = st.root.append('g'), cid = st.uid('pip');
  const open = !props.image && !(props.fill ?? 1); back.append('polygon').attr('points', shape(open ? 0 : 20, open ? 0 : 20)).attr('fill', open ? 'none' : C.signal).attr('stroke', open ? C.signal : 'none').attr('stroke-width', 10);
  if (!open) { front.append('polygon').attr('points', shape(0, 0)).attr('fill', props.image ? C.white : C.coal); st.defs.append('clipPath').attr('id', cid).append('polygon').attr('points', shape(0, 0)); }
  if (props.image) front.append('g').attr('clip-path', `url(#${cid})`).append('image').attr('href', props.image).attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('preserveAspectRatio', whole ? 'xMidYMid meet' : 'xMidYMin slice');
  const tab = props.label ? plate(st.root, st, up(props.label), {x: x + lean - 8, y: y - 54, h: 92, cap: 44, max: w * .8, fill: C.coal, color: C.white}) : null, cap = props.caption ? label(st.root, x, y + h + 64, String(props.caption), {size: 34, track: 0, weight: 700, font: F.sans}) : null;
  const life = props.life ?? meta.duration, out = Math.max(.9, life - .45), away = from * (W + 60);
  return {seek(t) {
    const go = (q, e) => `translate(${(away * (1 - q) + away * e).toFixed(1)} 0)`; back.attr('transform', go(snap(span(t, 0, .55)), easeIn(span(t, out + .06, .35)))); front.attr('transform', go(snap(span(t, .1, .55)), easeIn(span(t, out, .35))));
    tab?.seek(snap(span(t, .6, .4)), snap(span(t, out - .1, .25))); cap?.attr('opacity', span(t, .7, .2) * (1 - span(t, out - .1, .2)));
  }};
}

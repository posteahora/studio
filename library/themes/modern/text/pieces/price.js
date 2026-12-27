import {C, F, screen, slab, plate, setIn, rows, type, measure, pop, span, snap} from '../../kit.js';

// A price: the old one is struck through, a field of colour rises on a slant with the new one, and the term stands on a
// plate. For a course, a service, a product on offer. Only prices the user gave. Props: title (what is sold), was (the
// old price; '' for none), now, note (until when, what is included), wasAt, nowAt (when each is said), life.
export const meta = {duration: 4.5, live: true, opens: true};
export const defaults = {title: 'The full course', was: '$120', now: '$79', note: 'Until Friday', wasAt: .6, nowAt: 1.8};

export function mount(el, props = defaults) {
  const page = screen(el, props, {ground: 'light'}), {root, st} = page, key = pop(), wasAt = props.wasAt ?? .6, nowAt = props.nowAt ?? 1.8, was = props.was ?? defaults.was, o = {weight: 900, track: 0};
  const title = type(root, String(props.title ?? defaults.title), 120, 340, Math.min(60, 60 * 733 / measure(String(props.title ?? defaults.title), 60, {font: F.sans, weight: 700, track: 0})), {color: C.coal, font: F.sans, weight: 700});
  const old = root.append('g'), oldSet = was ? setIn([String(was)], 600, 200, {cap: 190}) : null, oldRow = oldSet ? rows(old, st, oldSet, 120, 410, {color: C.coal}) : null, ow = oldSet ? measure(oldSet.lines[0], oldSet.size, o) : 0, cy = 410 + (oldSet?.cap ?? 0) / 2;
  const line = old.append('line').attr('stroke', C.coal).attr('stroke-width', 26), field = slab(root, key.fill, 830, 580, 'bottom');
  const set = setIn([String(props.now ?? defaults.now)], 733, 350, {cap: 350}), now = rows(root, st, set, 120, (props.note ? 1240 : 1330) - set.cap, {color: key.on}), flip = key.fill === C.coal;
  const note = props.note ? plate(root, st, String(props.note), {x: 114, y: 1300, h: 140, cap: 48, max: 740, font: F.sans, weight: 700, fill: flip ? C.white : C.coal, color: flip ? C.coal : C.white}) : null;
  return {seek(t) {
    page.seek(t); title.attr('opacity', span(t, .3, .2)); oldRow?.seek(t, wasAt);
    const s = snap(span(t, nowAt - .35, .3)), x1 = 96, x2 = 96 + (ow + 48) * s; line.attr('x1', x1).attr('y1', cy + 26).attr('x2', x2).attr('y2', cy + 26 - 52 * s).attr('opacity', was && s > 0 ? 1 : 0); old.attr('opacity', 1 - .5 * span(t, nowAt, .3));
    field.attr('transform', `translate(0 ${(1450 * (1 - snap(span(t, nowAt - .1, .6)))).toFixed(1)})`); now.seek(t, nowAt + .1); note?.seek(snap(span(t, props.noteAt ?? nowAt + .7, .45)));
  }};
}

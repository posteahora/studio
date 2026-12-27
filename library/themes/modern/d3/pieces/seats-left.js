import {bar, clip, dark, grey, io, light, main, mix, num, object, place, plain, plates, poly, snap, span, words} from '../../objects.js';

// A bar on the chest fills as places go, and the count comes down to what is left. Only with real figures. Props: label, from
// (all places), left (what remains), unit. times: when the count starts.
export const meta = {duration: 3.5, live: true};
export const defaults = {label: 'Left', from: 50, left: 16, unit: 'places'};

export const mount = object('chest', [.45], (t, props) => {
  const all = Math.round(num(props.from, 1, 1e6, 50)), left = Math.round(num(props.left, 0, all, 16)), q = io(span(t, .45, 1.4)), w = 610 * (1 - left / all) * q;
  return plates(t, place((1 - snap(span(t, .05, .45))) * -1000, 0, 0, 1, bar(120, 1220, 700, 236, dark, .13) + words(props.label, 176, 1306, 72, 190, light) + words(`${Math.round(mix(all, left, q))} ${plain(props.unit)}`.trim(), 386, 1308, 100, 400, main) + bar(164, 1346, 610, 66, grey, .24) + clip(poly([[180, 1346], [180 + w, 1346], [164 + w, 1412], [164, 1412]], '#000'), bar(164, 1346, 610, 66, main, .24))));
});

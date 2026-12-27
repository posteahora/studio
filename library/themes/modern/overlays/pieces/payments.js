import {bar, dark, grey, light, list, main, mute, object, place, plates, snap, span, words} from '../../objects.js';

// Payment notices arrive one over another: sales start, a launch, a shop. Props: items (up to three {title, amount, time}, in the order they arrive). times: when each arrives.
export const meta = {duration: 3, live: true};
export const defaults = {
  items: [
    {title: 'Payment received', amount: '$450', time: '5 min ago'},
    {title: 'Payment received', amount: '$1,200', time: '2 min ago'},
    {title: 'Payment received', amount: '$900', time: 'now'},
  ],
};

export const mount = object('chest', [0.2, 0.8, 1.4], (t, props) => {
  let s = '';
  const A = [0.2, 0.8, 1.4],
    N = list(props.items, 3);
  N.forEach((n, k) => {
    const q = snap(span(t, A[k], 0.45));
    if (q <= 0.001) return;
    let p = 0;
    for (let j = k + 1; j < N.length; j++) p += snap(span(t, A[j], 0.45));
    const y = 1215 + p * 142,
      nw = p < 0.5;
    s += place(
      110 + (1 - q) * 1100,
      y,
      0,
      1,
      bar(0, 0, 800, 124, dark) +
        bar(0, 0, 104, 124, nw ? main : grey) +
        `<path d="M46 64l18 20 34-44" fill="none" stroke="${nw ? dark : light}" stroke-width="13"/>` +
        words(n?.title, 150, 56, 48, 400, light) +
        words(n?.time, 146, 102, 36, 400, mute) +
        words(n?.amount, 790, 90, 92, 220, nw ? main : light, 'end'),
    );
  });
  return plates(t, s);
});

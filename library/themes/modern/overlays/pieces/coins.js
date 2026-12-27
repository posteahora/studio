import {dark, fall, field, list, main, num, object, shade, span, under} from '../../objects.js';

// Three stacks of coins, each filling up in turn: income that grows, savings. Props: counts (coins in each stack, up to 8). times: when each stack starts.
export const meta = {duration: 3, live: true};
export const defaults = {counts: [3, 5, 8]};

export const mount = object('field', [0.3, 0.6, 0.9], (t, props) => {
  let s = '';
  list(props.counts, 3)
    .map((c, i) => [[215, 455, 700][i], num(c, 1, 8, 3)])
    .forEach(([x, c], i) => {
      for (let k = 0; k < c; k++) {
        const a = 0.3 + i * 0.3 + k * 0.09,
          q = span(t, a, 0.26);
        if (!q) continue;
        const y = 1530 - k * 46 - (1 - fall(q)) * 560;
        s += `<path d="M${x - 98} ${y}v32a98 30 0 0 0 196 0v-32z" fill="${shade}"/><path d="M${x + 20} ${y + 29}v32a98 30 0 0 0 78 -29v-32z" fill="#000" opacity=".2"/><ellipse cx="${x}" cy="${y}" rx="98" ry="30" fill="${main}"/><ellipse cx="${x}" cy="${y}" rx="68" ry="18" fill="none" stroke="${dark}" stroke-width="6" opacity=".85"/>`;
      }
    });
  return field(t, under(s));
});

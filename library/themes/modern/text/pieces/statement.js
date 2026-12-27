import {C, F, screen, plate, rise, setIn, type, measure, fit, capH, cues, up, span, snap} from '../../kit.js';

// The one thought the video is about, filling the screen line by line: each line as large as its words allow, each word
// rising as it is said, the marked words on a plate of the main colour. Once a video. Props: statement (a sentence, or
// an array of lines), emphasis (the words to mark), tag (small, above), foot (small, below), times (when each word is
// said, seconds into the piece), step (the beat without times), life.
export const meta = {duration: 5, live: true, opens: true};
export const defaults = {statement: ['You don\'t lack', 'clients.', 'You lack', 'a system'], emphasis: ['a system'], tag: '', foot: '', step: .2};

export function mount(el, props = defaults) {
  const page = screen(el, props), {root, st} = page, given = props.statement ?? defaults.statement, o = {weight: 900, track: 0}, bare = w => up(w).replace(/[^\p{L}\p{N}]/gu, '');
  const marked = new Set([].concat(props.emphasis ?? []).flatMap(e => String(e).split(/\s+/)).map(bare)), ratio = capH(100, o) / 100;
  const base = setIn(Array.isArray(given) ? given.map(up) : up(given), 768, 1000, {cap: 250, lines: 6}), WIDTH = 733;
  let sizes = base.lines.map(l => Math.min(fit(l, WIDTH, 4000, o), base.size * 1.5, 250 / ratio));
  const tall = s => s.reduce((sum, v) => sum + v * ratio * 1.46, 0), room = props.tag ? 1000 : 1090, k = Math.min(1, room / tall(sizes)); sizes = sizes.map(s => s * k);
  let y = (props.tag ? 400 : 310) + Math.max(0, (room - tall(sizes)) * .3), n = 0; const total = base.lines.join(' ').split(' ').length, at = cues(props, total, .4, .2), items = [];
  base.lines.forEach((line, i) => {
    const size = sizes[i], cap = size * ratio, words = line.split(' '), space = measure('a b', size, o) - measure('ab', size, o); let x = 120, run = null; y += cap * 1.24;
    words.forEach(w => {
      const wide = measure(w, size, o), hit = marked.has(bare(w)), when = at[n++];
      if (hit && run) { run.text += ' ' + w; } else if (hit) { run = {text: w, x, y, size, cap, when}; items.push(run); } else run = null;
      if (!hit) items.push({r: rise(root, st, w, x, y, size), when});
      x += wide + space;
    }); y += cap * .22;
  });
  for (const it of items) if (it.text) it.p = plate(root, st, it.text, {x: it.x - 26, y: it.y - it.cap * 1.32, h: it.cap * 1.62, cap: it.cap, max: 790 - (it.x - 120), left: it.cap * .3, right: it.cap * .3, pad: 14});
  const small = (s, yy) => s ? type(root, String(s), 120, yy, 46, {font: F.sans, weight: 700}) : null, tag = small(props.tag, 334), foot = small(props.foot, Math.min(1452, y + 90));
  return {seek(t) { page.seek(t); items.forEach(it => it.p ? it.p.seek(snap(span(t, it.when, .45))) : it.r.seek(snap(span(t, it.when, .5)))); tag?.attr('opacity', span(t, .3, .2)); foot?.attr('opacity', span(t, at.at(-1) + .5, .2)); }};
}

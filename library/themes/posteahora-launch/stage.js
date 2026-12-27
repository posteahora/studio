// The part of the theme's kit for scenes in which the person's own video is edited in front of the viewer (moments/pieces:
// one-ask, three-asks, look-pick, plan-yes). They change the shot itself, so they are drawn on a canvas of 1080 x 1920 and not
// as SVG; colours, clock and words are those of draw.js.
//
// `export const mount = stage(defaults, {talk, bolt, ui, cutout})`. Each look is {draw(k, p, t), beats}: `draw` paints the
// frame at second t, `beats` are the drawing's own seconds at which each of props.times lands.
//
// `k.raw()` is the shot as it was filmed, `k.edit(look, {…})` the same shot edited in a look of the theme: the person cut out on
// that look's ground, a title over the head, captions. `k.frame(box, r, draw)` puts either into a smaller frame, always whole, so
// that the head and the shoulders are in it. The look's own title plate is `k.tag(look, words, x, y, h, back, p)`.
// Words are always measured and set smaller where they would not fit. Text stands between y 225 and 1480, clear of the apps' buttons.
import {contrast} from '/library/_shared/palette.js';
import {clamp, headOf, sampleShot} from '/library/_shared/common/moments/pieces/_kit.js';
import {BOLT, BUBBLE, FACE, glide, HEAD_AT, inksOf, land, mix, part, waited, wordsOf} from './draw.js';

export const FULL = [0, 0, 1080], STANDS = 4.2, W = 1080, H = 1920;
const PI = Math.PI, range = n => Array.from({length: n}, (_, i) => i), snap = x => x >= 1 ? 1 : 1 - 2 ** (-10 * x), rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };
/** Where a shot has to stand, in shares of the frame, for its title to have room over the head: {q its size, x, y}. It is never smaller than the frame, or its cut sides would show. */
function standing(face = FACE) {
  const [left, top, right] = headOf(face), head = clamp(top, 0, .6), q = Math.max(1, (1 - HEAD_AT) / (1 - head));
  return {q, x: clamp(.5 - (left + right) / 2 * q, 1 - q, 0), y: Math.max(1 - q, HEAD_AT - head * q)};
}
const boltPath = new Path2D(BOLT), bubblePath = new Path2D(BUBBLE);

function tools(C, fonts, c0) {
  const {V, V2, V3, L, D, WH, on, hi, grey} = C, pale = C.paper.g === C.W ? C.pale : C.paper.g;
  let c = c0, live = null, cut = null, place = null, outlined = null, page = null;
  const apart = (ground, ...from) => from.find(x => contrast(x, ground) >= 1.35) ?? on(ground);
  const saved = draw => { c.save(); draw(); c.restore(); };
  /** Draws on another canvas for a while. */
  const into = (other, draw) => { const was = c; c = other; draw(); c = was; };
  const path = points => { c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); };
  const poly = (points, fill) => { path(points); c.closePath(); c.fillStyle = fill; c.fill(); };
  const box = (x, y, w, h, fill, r = 0) => { c.fillStyle = fill; c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); c.fill(); };
  const line = (points, colour, width) => { path(points); c.strokeStyle = colour; c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
  const dot = (x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const set = (size, weight) => { c.font = `${weight} ${size}px "${fonts.head}"`; c.letterSpacing = `${-.02 * size}px`; };
  const wide = (s, size, weight = 800) => { set(size, weight); return c.measureText(s).width; };
  /** One line, at most `most` wide. `of` is the whole line while it is still being typed, so that its size stays the same. */
  const text = (s, x, y, size, fill, {align = 'left', most = 960, weight = 800, of = s} = {}) => {
    const z = size * Math.min(1, most / Math.max(1, wide(of, size, weight)));
    set(z, weight); c.fillStyle = fill; c.textAlign = align; c.fillText(s, x, y - (size - z) * .35); c.letterSpacing = '0px';
  };
  const typed = (s, t, at, speed = 22) => s.slice(0, Math.floor(Math.max(0, t - at) * speed));
  /** Turned and scaled round a point. */
  const about = (x, y, {turn = 0, size = 1}, draw) => saved(() => { c.translate(x, y); c.rotate(turn); c.scale(size, size); c.translate(-x, -y); draw(); });
  const move = (x, y, draw) => saved(() => { c.translate(x, y); draw(); });
  const faded = (q, draw) => { if (q > 0) saved(() => { c.globalAlpha *= Math.min(1, q); draw(); }); };
  const raised = (draw, blur = 28, down = 12) => saved(() => { c.shadowColor = 'rgba(11,7,20,.33)'; c.shadowBlur = blur; c.shadowOffsetY = down; draw(); });

  // signs
  const bolt = (x, y, h, fill, turn = -.17) => saved(() => { c.translate(x, y); c.rotate(turn); c.scale(h / 378, h / 378); c.translate(-497, -485); c.fillStyle = fill; c.fill(boltPath); });
  /** Draws only inside the bolt. */
  const insideBolt = (x, y, h, turn, draw) => saved(() => { const q = h / 378, way = new Path2D(); way.addPath(boltPath, new DOMMatrix().translate(x, y).rotate(turn * 180 / PI).scale(q, q).translate(-497, -485)); c.clip(way); draw(); });
  const check = (x, y, s, colour) => line([[x - s * .5, y], [x - s * .14, y + s * .36], [x + s * .52, y - s * .38]], colour, s * .22);
  const cursor = (x, y, s = 3.6) => saved(() => { c.translate(x, y); c.scale(s, s); path([[0, 0], [0, 30], [8, 23], [14, 36], [20, 33], [14, 21], [24, 20]]); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = WH; c.stroke(); c.fillStyle = D; c.fill(); });
  /** The cursor on its way: stops are [x, y, second]. */
  const follow = (t, stops) => { const i = stops.findIndex(s => t < s[2]), b = stops[i < 0 ? stops.length - 1 : i], a = stops[Math.max(0, (i < 0 ? stops.length : i) - 1)], q = a === b ? 1 : glide(part(t, a[2], b[2] - a[2])); cursor(mix(a[0], b[0], q), mix(a[1], b[1], q)); };
  /** How large a button is while it is pressed at `at`. */
  const pressed = (t, at) => 1 - .13 * Math.sin(part(t, at, .22) * PI);
  const waiting = (x, y, t, colour) => range(3).forEach(i => dot(x + (i - 1) * 48, y - 14 * Math.max(0, Math.sin(t * 9 - i * .9)), 15, colour));

  // plates
  const bubbleShape = (x, y, w, h, r, side, fill) => { const e = side > 0 ? x + w : x; box(x, y, w, h, fill, r); poly([[e, y + h - r * 1.3], [e, y + h + 46], [e - side * r * 1.7, y + h - 1], [e - side * r * 1.7, y + h - r * 1.3]], fill); };
  /** A speech bubble that grows out of its tail; side -1 has the tail on the left, 1 on the right. */
  const bubble = (x, y, w, h, fill, side, p, inside = () => {}, r = 58) => { if (p > 0) about(side > 0 ? x + w : x, y + h, {size: land(p)}, () => { bubbleShape(x, y, w, h, r, side, fill); inside(); }); };
  const pill = (s, x, y, w, h, fill, size = 1) => about(x + w / 2, y + h / 2, {size}, () => { box(x, y, w, h, fill, h * .28); text(s, x + w / 2, y + h * .68, h * .5, on(fill), {align: 'center', most: w * .86}); });
  /** The way round a sheet with torn edges; `a` is how rough they are. */
  const torn = (x, y, w, h, seed, a = 5) => { const n = 26, m = 36, j = i => (rnd(seed * 31 + i) - .5) * 2 * a; path([...range(n).map(i => [x + w * i / n, y + j(i)]), ...range(m).map(i => [x + w + j(i + 50), y + h * i / m]), ...range(n).map(i => [x + w - w * i / n, y + h + j(i + 100)]), ...range(m).map(i => [x + j(i + 150), y + h - h * i / m])]); c.closePath(); };
  const leaf = (x, y, w, h, fill, seed) => { torn(x, y, w, h, seed); c.fillStyle = fill; raised(() => c.fill(), 18, 8); };
  /** The handles of a selected thing. */
  const selected = ([x, y, w, h], colour = L, thick = 10, knob = 40) => { c.strokeStyle = colour; c.lineWidth = thick; c.strokeRect(x, y, w, h); for (const a of [x, x + w]) for (const b of [y, y + h]) box(a - knob / 2, b - knob / 2, knob, knob, colour, 4); };
  const sized = (s, z, pad, weight) => { const w = wide(s, z, weight), most = 960 - pad, q = Math.min(1, most / Math.max(1, w)); return [w * q + pad, most]; };
  const tags = {
    bolt(s, x, y, h, fill, p) {
      const [w, most] = sized(s, h * .72, h * .7), q = snap(p);
      saved(() => { c.beginPath(); c.rect(x - w / 2 - 20, y - h, (w + 40) * q, h * 2); c.clip(); poly([[x - w / 2 + 12, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2 - 20, y], [x + w / 2 + 12, y - 4], [x + w / 2 - 22, y + h / 2], [x - w / 2 - 10, y + h / 2]], fill); text(s, x, y + h * .25, h * .72, on(fill), {align: 'center', most}); });
    },
    talk(s, x, y, h, fill, p, side = -1) {
      const [w, most] = sized(s, h * .62, h * .9);
      about(x + side * w / 2, y + h / 2, {size: land(p)}, () => { box(x - w / 2, y - h / 2, w, h, fill, h * .42); const e = x + side * w / 2; poly([[e, y - h * .05], [e, y + h * .78], [e - side * h * .6, y + h * .45]], fill); text(s, x, y + h * .22, h * .62, on(fill), {align: 'center', most}); });
    },
    ui(s, x, y, h, fill, p) {
      const [w, most] = sized(s, h * .66, h * .7, 700);
      faded(p * 3, () => about(x, y, {size: mix(1.12, 1, snap(p))}, () => { box(x - w / 2, y - h / 2, w, h, fill, 10); text(s, x, y + h * .23, h * .66, on(fill), {align: 'center', weight: 700, most}); selected([x - w / 2 - 10, y - h / 2 - 10, w + 20, h + 20], fill === L ? V : L, 5, 20); }));
    },
    cutout(s, x, y, h, fill, p, seed = 5) {
      const [w, most] = sized(s, h * .66, h * .9), q = snap(p);
      faded(p * 4, () => move(0, (1 - q) * 160, () => about(x, y, {turn: -.03 + (1 - q) * .1}, () => { leaf(x - w / 2, y - h / 2, w, h, fill, seed); text(s, x, y + h * .23, h * .66, on(fill), {align: 'center', most}); })));
    },
  };
  const tag = (look, s, x, y, h, fill, p, extra) => { if (p > 0 && s) tags[look](s, x, y, h, fill, p, extra); };

  // the shot
  const raw = () => c.drawImage(live, 0, 0, W, H);
  /** The person alone. `settle` 0 is where they were filmed, 1 where the title has room over the head. */
  const person = (settle, edged) => { const q = mix(1, place.q, settle), at = [place.x * W * settle, place.y * H * settle, W * q, H * q]; c.drawImage(edged ? outline() : cut, ...at); };
  /** The person with a paper edge, made once for each frame. */
  const outline = () => {
    if (outlined) return outlined;
    const flat = Object.assign(document.createElement('canvas'), {width: 540, height: 960}), sheet = Object.assign(document.createElement('canvas'), {width: W, height: H}), a = flat.getContext('2d'), b = sheet.getContext('2d');
    a.drawImage(cut, 0, 0, 540, 960); a.globalCompositeOperation = 'source-in'; a.fillStyle = WH; a.fillRect(0, 0, 540, 960);
    for (let i = 0; i < 16; i++) b.drawImage(flat, Math.cos(i * PI / 8) * 13, Math.sin(i * PI / 8) * 13, W, H);
    b.drawImage(cut, 0, 0, W, H); return outlined = sheet;
  };
  const wavy = (y, seed, up) => { path([[-10, H], ...range(41).map(i => [i * 27, y + up + 36 * Math.sin(i * .2 + seed) + 12 * rnd(i + seed)]), [1100, H]]); c.closePath(); };
  const disc = (r, rough, seed, fill) => { path(range(60).map(i => { const q = r + rough * rnd(i + seed); return [540 + q * Math.cos(i / 9.55), 760 + q * Math.sin(i / 9.55)]; })); c.closePath(); c.fillStyle = fill; c.fill(); };
  const grounds = {
    bolt() { const g = C.night.g; box(0, 0, W, H, g); poly([[0, 1180], [1080, 760], [1080, H], [0, H]], apart(g, V, D)); bolt(700, 560, 1560, L, .02); },
    talk() { const g = C.field.g; box(0, 0, W, H, g); saved(() => { c.translate(540, 700); c.scale(1.55, 1.55); c.translate(-500, -490); c.fillStyle = apart(g, V3, V); c.fill(bubblePath); }); },
    ui() { const g = C.paper.g; box(0, 0, W, H, g); c.fillStyle = on(g) === D ? grey(.88) : grey(.14); for (let x = 60; x < W; x += 96) c.fillRect(x, 0, 3, H); for (let y = 60; y < H; y += 96) c.fillRect(0, y, W, 3); box(110, 330, 860, 1300, C.paper.o); c.strokeStyle = on(g); c.lineWidth = 8; c.strokeRect(110, 330, 860, 1300); for (const x of [110, 970]) { box(x - 22, 308, 44, 44, L); c.strokeRect(x - 22, 308, 44, 44); } },
    cutout() { box(0, 0, W, H, pale); disc(520, 14, 0, WH); disc(490, 10, 7, L); for (const [y, fill, seed] of [[1480, V3, 4], [1640, V, 9]]) { wavy(y, seed, 0); c.fillStyle = WH; c.fill(); wavy(y, seed, 18); c.fillStyle = fill; c.fill(); } },
  };
  // the way each look takes over the shot, `q` of it done: sets the path of what is already changed
  const zigzag = q => range(8).map(i => [-420 + 1950 * q + (i % 2 ? 80 : -80) - (i - 3.5) * 34, i * H / 7]);
  const taken = {
    bolt: q => { path([[-700, 0], ...zigzag(q), [-700, H]]); c.closePath(); }, talk: q => { c.beginPath(); c.arc(860, 1330, q * 1800, 0, 7); }, ui: q => { c.beginPath(); c.rect(0, 0, W, H * q); },
    cutout: q => { const y = H * (1 - q) - 30; path([[0, H], ...range(41).map(i => [i * 27, y + 18 * rnd(i + 3)]), [W, H]]); c.closePath(); },
  };
  const heads = {bolt: [270, 150], talk: [250, 160], ui: [225, 140], cutout: [235, 160]}, feet = {bolt: [1425, 112], talk: [1410, 124], ui: [1410, 112], cutout: [1415, 122]};
  /**
   * The edited shot, over the whole frame. `open` 0 to 1: how far the new ground has come over the filmed one; `title` and `words`
   * 0 to 1: how far those are in; `settle`: see person(). `lines` are the captions, one after another by the clock `t`.
   */
  const edit = (look, {open = 1, title = '', shown = 1, lines = [], words = 0, settle = open >= 1 ? 1 : 0, t = 0} = {}) => {
    if (open < 1) raw();
    if (open > 0) {
      saved(() => { if (open < 1) { taken[look](open); c.clip(); } grounds[look](); person(settle, look === 'cutout'); });
      if (open < 1 && look === 'bolt') { path(zigzag(open)); c.strokeStyle = L; c.lineWidth = 26; c.lineJoin = 'miter'; c.stroke(); }
      if (open < 1 && look === 'ui') box(0, H * open - 9, W, 18, L);
    }
    const [y, h] = heads[look], [below, high] = feet[look], fill = {bolt: WH, talk: WH, ui: D, cutout: WH}[look], said = lines.filter(Boolean);
    tag(look, title, 540, y, h, fill, shown, {talk: 1, cutout: 31}[look]);
    if (words > 0 && said.length) tag(look, said[Math.floor(t / .55) % said.length], 540, below, high, look === 'talk' || look === 'cutout' ? WH : L, words < 1 ? words : Math.min(1, t % .55 / .12 + .45), {cutout: 17}[look]);
  };
  /** A frame of 9:16 at [x, y, width] with the whole 1080 x 1920 of `draw` in it. */
  const frame = ([x, y, w], r, draw, {turn = 0, edge = 0, colour = WH} = {}) => saved(() => {
    const h = w * 16 / 9; c.translate(x + w / 2, y + h / 2); c.rotate(turn); c.translate(-w / 2, -h / 2); if (edge) box(-edge, -edge, w + 2 * edge, h + 2 * edge, colour, r ? r + edge : 0);
    c.beginPath(); r ? c.roundRect(0, 0, w, h, r) : c.rect(0, 0, w, h); c.clip(); c.scale(w / W, w / W); draw();
  });
  /** From one frame to another, `q` of the way. */
  const grow = (q, from, to = FULL) => from.map((v, i) => mix(v, to[i], q));
  /** A drawing made smaller, so that what stood at y0 stands at y1; `at` says where one of its frames ends up. */
  const smaller = (s, y0, y1) => ({draw: inside => saved(() => { c.translate(540, y1); c.scale(s, s); c.translate(-540, -y0); inside(); }), at: ([x, y, w]) => [540 + (x - 540) * s, y1 + (y - y0) * s, w * s]});
  /** A sheet peeled off from its lower right corner, `q` of it, with `draw` on it; its back is white. */
  const peel = (q, draw) => {
    page ??= Object.assign(document.createElement('canvas'), {width: W, height: H}); into(page.getContext('2d'), draw);
    const R = 170, fold = mix(1120, -1620, q), far = 1060, turn = Math.atan2(.69, .72), steps = 44;
    const strip = (from, to, start, end, fill, shade) => saved(() => {      // the part of the sheet between two distances along the pull, where it lies now
      const s = (end - start) / (to - from); if (Math.abs(s) < .004) return;
      c.translate(540, 960); c.rotate(turn); c.translate(start - from * s, 0); c.scale(s, 1); c.beginPath(); c.rect(from - 1, -1200, to - from + 2, 2400); c.clip(); c.rotate(-turn); c.translate(-540, -960);
      if (fill) box(0, 0, W, H, fill); else c.drawImage(page, 0, 0, W, H); if (shade > 0) box(0, 0, W, H, `rgba(11,7,20,${shade.toFixed(3)})`);
    });
    saved(() => { c.translate(540, 960); c.rotate(turn); const g = c.createLinearGradient(fold, 0, fold + R * 2, 0); g.addColorStop(0, 'rgba(11,7,20,.42)'); g.addColorStop(1, 'rgba(11,7,20,0)'); c.fillStyle = g; c.fillRect(fold, -1200, R * 2, 2400); });
    if (fold > -far) strip(-far, Math.min(far, fold), -far, Math.min(far, fold), null, 0);
    const lies = o => o < PI * R ? fold + R * Math.sin(o / R) : fold - (o - PI * R);
    for (let i = 0; i < steps; i++) { const a = PI * i / steps, b = PI * (i + 1) / steps, from = fold + a * R, to = Math.min(far, fold + b * R); if (to > from && to > -far) strip(from, to, lies(a * R), lies(to - fold), i < steps / 2 ? null : WH, i < steps / 2 ? .4 * Math.sin(a) : .3 * Math.sin(a)); }
    const from = Math.max(-far, fold + PI * R); if (from < far) strip(from, far, lies(from - fold), lies(far - fold), WH, 0);
  };
  return {...C, tint: C.pale, pale, apart, saved, into, box, poly, line, dot, text, wide, typed, about, move, faded, raised, bolt, insideBolt, check, cursor, follow, pressed, waiting, bubble, bubbleShape, pill, leaf, selected, tag, raw, edit, frame, grow, smaller, peel, part, snap, glide, land, mix, range,
    get c() { return c; }, take(now) { live = now.live; cut = now.cut; place = standing(now.face ?? undefined); outlined = null; }};
}

export function stage(defaults, drawings) {
  return async (el, props, {look, palette, variant} = {}) => {
    const {draw, beats = []} = drawings[variant] ?? drawings.talk, canvas = Object.assign(document.createElement('canvas'), {width: W, height: H}), c = canvas.getContext('2d');
    Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%'}); el.append(canvas);
    const k = tools(inksOf(palette ?? {main: '#824CFF', dark: '#14161C', light: '#F6F7F9', second: '#E6F75A'}), {head: String(look?.head ?? 'Outfit').replace(/["\\]/g, '')}, c), p = wordsOf(defaults, props);
    const given = typeof props?.shot?.frame === 'function' ? props.shot : null, shot = given ?? await sampleShot();
    const clockOf = Array.isArray(props?.times) && props.times.some(Number.isFinite) ? waited(beats, props.times, Math.max(STANDS, Number(props.life) || 0)) : t => t;
    const show = (t, now) => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); if (!now?.live || !now.cut) return;      // a pass that only measures the page has no picture
      k.take(now); c.save(); draw(k, p, clockOf(t)); c.restore();
    };
    el.__dispose = () => { if (!given) shot.close(); };
    return {seek(t) { const now = shot.frame(t); return now?.then ? now.then(n => show(t, n)) : show(t, now); }};
  };
}

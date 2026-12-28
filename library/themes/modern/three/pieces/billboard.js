import {PICTURES, glide, list, mix, plain, scene, span, range} from '/library/_shared/scene3d.js';

// A billboard over the city at night: its lights flicker on over your picture. For a launch, an offer, a brand. Props: image, lines (1 or 2 short
// lines on it), note (an offer: "-20%"); without lines the picture fills the board. times: when it lights up.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {image: PICTURES[4], lines: ['TAKE IT', 'TODAY'], note: '-20%'};

const any = n => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
export const mount = scene(defaults, {beats: [0.55]}, (k, p, s) => {
  const {C} = k, lines = list(p.lines, 2).map(line => plain(line, 14)).filter(Boolean), note = plain(p.note, 12), sign = s.group(), beam = C.other === C.main ? C.main : C.soft;
  const face = s.photo(p.image, 1200, 640, {over: x => { if (!lines.length) return; k.poly(x, [[0, 0], [620, 0], [620 - 190 * k.lean, 640], [0, 640]], C.main); lines.forEach((line, i) => k.text(x, line, 50, 230 + i * 160, 176, C.onMain, 'left', 490 - i * 40)); k.text(x, note, 50, 560, 140, C.onMain, 'left', 390); }});
  const board = s.slab(12.6, 6.72, 0.7, face, {side: C.grey}); board.position.y = 4.2; sign.add(board, s.put(s.block(13, 0.18, 1.3, C.mute), 0, 0.7, 0.8)); for (const x of [-3.6, 3.6]) sign.add(s.put(s.block(0.6, 16, 0.6, C.grey), x, -6.5, -0.6)); for (const x of [-4, 0, 4]) sign.add(s.put(s.block(0.6, 0.3, 0.5, C.light), x, 0.95, 1.4)); s.scene.add(sign);
  for (const i of range(16)) {
    const w = 3 + any(i) * 3, high = 5 + any(i + 40) * 11, house = s.block(w, high, 3, i % 3 ? C.floor : C.grey), z = -14 - any(i + 9) * 8; house.position.set((i - 8) * 3.4, -11 + high / 2, z); s.scene.add(house);
    for (let y = 0; y < high - 2; y += 1.5) for (const x of range(3)) if (any(i * 31 + y * 7 + x) > 0.55) s.scene.add(s.put(s.lit(0.45, 0.7, beam), house.position.x - w / 3 + (x * w) / 3, house.position.y - high / 2 + 1.4 + y, z + 1.52));
  }
  return t => {
    const on = t < 0.55 ? 0 : t < 0.62 ? 1 : t < 0.75 ? 0.15 : 1, near = glide(span(t, 0, 3.6)); board.front.material.color.setScalar(0.12 + 0.88 * on); s.camera.position.set(mix(-9, 1.5, near), mix(-7, -1.5, near), mix(38, 32, near)); s.camera.lookAt(0, 2.7, 0);
    return {back: c => k.ground(c, C.dark)};
  };
});

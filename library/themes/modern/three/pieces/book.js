import {PICTURES, entries, glide, list, mix, out, plain, range, scene, span, PI} from '/library/_shared/scene3d.js';

// Your guide as a book: it turns to face you, opens and its pages go over. For a free guide, a course, a menu. Props: cover (a picture of the
// whole cover, about 2:3), or lines (the title, 1 or 2 lines) with image; pages (up to 5 of {src, text}: page pictures or names of the steps); text (the plate). times: when it opens, the plate, the second page, the third.
export const meta = {duration: 4, live: true, opens: true};
export const defaults = {lines: ['SELL WITH', 'NO FEAR'], image: PICTURES[4], pages: ['Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'].map((text, i) => ({text, src: i % 2 ? '' : PICTURES[(i + 1) % 6]})), text: 'Free, link in bio'};

const W = 6.2, H = 8.8;
export const mount = scene(defaults, {beats: [1.05, 1.6, 1.95, 2.75], lift: 90}, (k, p, s) => {
  const {C} = k, {T} = s, lines = list(p.lines, 2).map(line => plain(line, 18)), whole = k.show(p.cover), photo = k.show(p.image), pages = entries(p.pages, 5);
  const cover = s.canvas(620, 880, x => { k.box(x, 0, 0, 620, 880, C.main); if (whole.held) return whole.fill(x, 0, 0, 620, 880); photo.fill(x, 0, 330, 620, 550); k.poly(x, [[0, k.edge(430, 300)], [620, k.edge(300, 430)], [620, 250], [0, 250]], C.main); lines.forEach((line, i) => k.text(x, line, 40, 180 + i * 130, 160, C.onMain, 'left', 540)); });
  const page = i => { const {text} = pages[i] ?? {}, shown = k.show(pages[i]), name = plain(text, 20); return s.canvas(620, 880, x => { k.box(x, 0, 0, 620, 880, C.light); if (shown.held && !name) return shown.fill(x, 0, 0, 620, 880); k.text(x, name, 50, 140, 110, C.dark, 'left', 520); if (shown.held) shown.fill(x, 50, 180, 520, 330); for (const j of range(shown.held ? 6 : 12)) k.box(x, 50, (shown.held ? 560 : 200) + j * 48, j % 4 === 3 ? 330 : 520, 16, C.soft); }, shown.moving); };
  const book = s.group(), block = s.block(W - 0.15, H - 0.2, 0.8, [C.soft, C.soft, C.soft, C.soft, page(4), C.light]); s.scene.add(book); book.add(s.put(block, W / 2, 0, -0.2), s.put(s.block(W, H, 0.1, C.dark), W / 2, 0, -0.68)); s.floor(-6.2);
  const leaf = (front, back, stiff) => {
    const in_ = stiff ? 0 : 1, sheet = new T.PlaneGeometry(W - in_ * 0.15, H - in_ * 0.2, 14, 1); sheet.translate(W / 2, 0, 0); const rest = [...sheet.attributes.position.array], under = sheet.clone(), uv = under.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    const a = new T.Mesh(sheet, s.material(front)), b = new T.Mesh(under, s.material(back)); a.material.side = T.FrontSide; b.material.side = T.BackSide; a.castShadow = true; book.add(a, b);
    return (q, z) => { const turn = q * PI * 0.985, curl = in_ * Math.sin(q * PI) * 1.1; for (const geometry of [sheet, under]) { const at = geometry.attributes.position; for (let i = 0; i < at.count; i++) { const r = rest[i * 3], angle = turn - curl * (r / W - 0.5) * 1.2; at.setX(i, Math.cos(angle) * r); at.setZ(i, Math.sin(angle) * r + z * (1 - q) + 0.12 * q * (1 - z)); } at.needsUpdate = true; geometry.computeVertexNormals(); } };
  };
  const leaves = [leaf(cover, C.dark, true), leaf(page(0), page(1)), leaf(page(2), page(3))];
  return t => {
    const e = out(span(t, 0.05, 0.7)), open = glide(span(t, 1.05, 0.8)); leaves[0](open, 0.32); leaves[1](glide(span(t, 1.95, 0.7)), 0.27); leaves[2](glide(span(t, 2.75, 0.7)), 0.23);
    book.position.set(mix(-3.1, 0, open), -0.4 - (1 - e) * 16, mix(-1, -8.5, open)); book.rotation.set(-0.2, mix(-3.6, mix(-0.42, -0.08, open), e), 0);
    return {back: c => k.ground(c, C.dark, C.pale, 1150, 970), front: c => k.plate(c, plain(p.text, 26), 540, 1290, 140, C.main, C.onMain, out(span(t, 1.6, 0.35)), 'center')};
  };
});

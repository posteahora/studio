// The user's own reels stand round the person, never over the face: a fan of shards with the title in solid letters, a ring of bubbles, a frame and a
// timeline in depth, layers of a paper theatre. For "five ideas", examples, an introduction. Give the entry "behind": "around".
// Props: items (3 to 8 of {src}), title (one to three words, looks bolt and cutout). times: when they start to come.
import {FACES, PICTURES} from '/library/_shared/scene3d.js';
import {PI, arrive, clamp, glide, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 3.4, live: true, wraps: true};
export const defaults = {items: [...PICTURES, ...FACES.slice(0, 2)].map(src => ({src})), title: 'Five ideas'};

export const mount = solid(defaults, {
  bolt: {
    beats: [.1],
    build(k, p, s) {
      const w = 2.7, h = 4.1, cut = .35, shard = k.shape([[-w / 2 + cut, h / 2], [w / 2, h / 2], [w / 2 - cut, -h / 2], [-w / 2, -h / 2]]), fan = [172, 132, 90, 48, 8].map((degrees, i) => { const item = k.item(i), card = k.solid(shard, w, h, .5, k.map(270, 410, c => k.reel(c, item, 270, 410, false), {q: 1.4, live: k.moves(item)}), i % 2 ? k.L : k.V); s.scene.add(card); return {card, a: degrees * PI / 180}; });
      const word = p.title ? k.front(s.letters(p.title, 1.8, .8, k.WH, k.V)) : null; if (word) { word.scale.setScalar(Math.min(1, 9.2 / word.wide)); s.scene.add(word); }
      return (t, now) => {
        fan.forEach(({card, a}, i) => { const q = land(part(t, .1 + i * .1, .5)); card.visible = q > 0; card.position.set(Math.cos(a) * 4.1 * q, 2.3 + Math.sin(a) * 4.9 * q + .12 * Math.sin(now * 2 + i), -1 - (1 - q) * 3); card.rotation.set(0, -Math.cos(a) * .55 + (1 - q) * 2, (a - PI / 2) * .22); card.scale.setScalar(.4 + .6 * clamp(q)); });
        if (word) { word.position.set(0, -4.2, 2); word.rotation.y = -.3 + .2 * part(now, .8, 2.6); word.children.forEach((letter, i) => { const q = part(t, .85 + i * .05, .4); letter.visible = q > 0; letter.position.y = (1 - land(q)) * -3; }); } return {};
      };
    },
  },
  talk: {
    beats: [0],
    build(k, p, s) {
      const n = 7, ring = range(n).map(i => {
        const item = k.item(i), side = i % 2 ? 1 : -1, [fill, dark] = [[k.V, k.V2], [k.L, k.L2], [k.WH, k.edge]][i % 3], rim = k.solid(k.bubble(2.8, 3, .85, side, .95), 2.8, 3, .3, fill, dark); rim.position.z = -.25;
        const one = s.group(rim, k.solid(k.bubble(2.5, 2.7, .75, side, .8), 2.5, 2.7, .45, k.map(250, 270, c => k.photo(c, item, 0, 0, 250, 270), {q: 1.6, live: k.moves(item)}), fill)); s.scene.add(one); return one;
      });
      return (t, now) => { const here = arrive(part(t, 0, 1)); ring.forEach((one, i) => { const a = i / n * 2 * PI + now * .75 + (1 - here) * 2, near = Math.sin(a); one.userData.front = near > 0; one.position.set(Math.cos(a) * 4.5, -1.7 - near * 2.8, near * 4); s.size(one, land(part(t, i * .06, .45))); one.rotation.set(0, Math.cos(a) * .5, .05 * Math.sin(now * 2 + i)); }); return {}; };
    },
  },
  ui: {
    beats: [.05],
    build(k, p, s) {
      const back = s.group(), front = k.front(s.group()), W = 8.6, H = 12.4, z = -1.6; s.scene.add(back, front);
      const plate = k.slab(W, H, .2, k.map(430, 620, c => { k.box(c, 0, 0, 430, 620, k.V); c.strokeStyle = '#ffffff30'; c.lineWidth = 2; c.beginPath(); for (const i of range(9)) { c.moveTo(i * 48, 0); c.lineTo(i * 48, 620); } for (const i of range(13)) { c.moveTo(0, i * 48); c.lineTo(430, i * 48); } c.stroke(); }), k.V2, {r: 0}); back.add(s.put(plate, 0, 0, z - .4));
      for (const [w, h, x, y] of [[W, .42, 0, H / 2], [.42, H, -W / 2, 0], [.42, H, W / 2, 0]]) back.add(s.put(s.block(w, h, 1.2, k.WH), x, y, z + .4)); for (const x of [-1, 1]) back.add(s.put(s.block(1, 1, 1.6, k.L), x * W / 2, H / 2, z + .4));
      const shown = range(5).map(k.item), track = k.slab(9, 2.4, .7, k.map(900, 240, c => { k.box(c, 0, 0, 900, 240, k.D); shown.forEach((item, i) => k.photo(c, item, 26 + i * 172, 26, 160, 112, 12)); for (const i of range(70)) { const h = 8 + 50 * Math.abs(Math.sin(i * 1.7) * .6 + Math.sin(i * .4) * .4); k.box(c, 28 + i * 12.2, 190 - h / 2, 7, h, k.L, 3); } }, {q: 1.6, live: k.moves(...shown)}), k.grey(.12), {r: .35}), head = s.block(.16, 3.1, .3, k.WH); front.add(track, head);
      return (t, now) => { back.rotation.y = front.rotation.y = mix(.55, -.28, glide(part(now, .2, 3))); back.position.set(0, 1.3 + (1 - arrive(part(t, .05, .7))) * 16, -1); front.position.set(0, -4.6 - (1 - land(part(t, .6, .55))) * 8, 2); head.position.set(mix(-4, 3.6, part(now, 1, 2.4)), 0, .6); return {}; };
    },
  },
  cutout: {
    beats: [.05],
    build(k, p, s) {
      const things = [], add = (thing, x, y, z, at, {front = false, turn = 0, from = 12} = {}) => { if (front) k.front(thing); s.scene.add(thing); things.push({thing, x, y, z, at, front, turn, from}); };
      const jagged = (c, r, rough, seed) => { c.beginPath(); for (const i of range(60)) { const a = i / 60 * 2 * PI, q = r + rough * Math.abs(Math.sin(i * 12.9 + seed)); c.lineTo(480 + q * Math.cos(a), 480 + q * Math.sin(a)); } c.closePath(); }; const sun = k.sheet(9.6, 9.6, k.map(960, 960, c => { jagged(c, 455, 14, 0); c.fillStyle = k.WH; c.fill(); jagged(c, 430, 10, 9); c.fillStyle = k.L; c.fill(); })); sun.receiveShadow = false; add(sun, 0, 2.6, -4, .05);
      [[-3.5, 3.4, .14, .45], [3.5, 2.6, -.12, .6], [-3.3, -1.6, -.1, .75], [3.7, -2.3, .12, .9]].forEach(([x, y, turn, at], i) => { const item = k.item(i); add(k.sheet(2.7, 3.9, k.print(270, 390, i + 50, (c, w, h) => k.reel(c, item, w, h, false), {margin: 14, q: 1.5, live: k.moves(item)}), .6), x, y, -1.5 + i * .2, at, {turn}); });
      const hill = (fill, seed, high, phase) => k.sheet(13, 5.2, k.map(1300, 520, c => { for (const [off, colour] of [[4, k.WH], [22, fill]]) { c.beginPath(); c.moveTo(0, 520); for (const i of range(66)) c.lineTo(i * 20, off + high + high * Math.sin(i * .11 + phase) + 14 * Math.abs(Math.sin((seed + i) * 7.7))); c.lineTo(1300, 520); c.closePath(); c.fillStyle = colour; c.fill(); } }), .2); add(hill(k.V3, 3, 60, .4), 0, -6.2, 1.2, .2, {front: true, from: 9}); add(hill(k.V, 30, 50, 2.6), 0, -7.7, 2.4, .35, {front: true, from: 9});
      return (t, now) => { things.forEach(({thing, x, y, z, at, front, turn, from}, i) => { const q = land(part(t, at, .6)); thing.visible = t > at; thing.position.set(x + (front ? .25 * Math.sin(now * .9 + i) : 0), y - (1 - q) * from, z); thing.rotation.set(0, i && !front ? .18 * Math.sin(now * 2 + i) : 0, turn + (front ? 0 : (1 - q) * (i % 2 ? .5 : -.5))); }); return {front: c => k.title(c, p.title, 1400, 130, k.WH, part(t, 1.2, .45))}; };
    },
  },
}, {around: true});

// From the chat to the video: the request is written, the work is done, the reel is there. A chat struck open by the bolt, an answer that turns
// over and is the reel, a reel taken apart into its layers, a book whose page stands up. For how the studio works, for any service in a chat.
// Props: items (the finished reel first; look cutout shows two more behind it), request (two lines), app (whose chat it is), done (three things
// it did), title (look bolt), reply (the button, look talk), layers (three names, look ui), words (the reel's own title in two lines, look
// ui), plan (three steps, look cutout). times: when the reel appears (bolt, talk), when it comes apart (ui), when the page is turned (cutout).
import {PICTURES} from '/library/_shared/scene3d.js';
import {PI, arrive, clamp, fall, glide, ground, land, mix, part, range, solid} from '../../solid.js';

export const meta = {duration: 3.8, opens: true};
export const defaults = {
  items: PICTURES.slice(2, 5).map((src, i) => ({src, name: ['north.cafe', 'studio.75', 'south.bags'][i], text: ['How we do it', 'Before and after', 'Made by hand'][i]})),
  request: ['Make a reel', 'from my clip'], app: 'Claude Code', done: ['Cut the pauses', 'Wrote the titles', 'Added music'], title: 'Ready to post', reply: 'See the reel', layers: ['Graphics', 'Titles', 'Sound'], words: ['This is how', 'we do it'], plan: ['The hook', 'Three steps', 'The ending'],
};

const head = (k, c, p, x, y, ink, mark) => { k.bolt2(c, x, y, 64, mark); k.text(c, p.app, x + 46, y + 16, 44, ink, 'left', {body: true, fit: 420}); };
export const mount = solid(defaults, {
  bolt: {
    beats: [1.32],
    build(k, p, s) {
      const w = 8.8, h = 9.6, chat = k.map(880, 960, c => {
        const back = k.grey(.04), panel = k.grey(.14), ink = k.on(back); k.box(c, 0, 0, 880, 960, back); head(k, c, p, 70, 74, ink, k.L); k.box(c, 0, 140, 880, 3, panel); k.box(c, 150, 190, 690, 200, k.V, 30); p.request.forEach((line, i) => k.text(c, line, 190, 275 + i * 75, 66, k.on(k.V), 'left', {fit: 610}));
        p.done.forEach((line, i) => { if (line) { k.bolt2(c, 80, 480 + i * 120, 70, k.L); k.text(c, line, 130, 503 + i * 120, 60, ink, 'left', {body: true, fit: 690}); } }); k.box(c, 40, 836, 800, 90, panel, 24);
      }, {q: 1.2}), crack = [[-.6, h / 2], [.5, 2.3], [-.7, 2.7], [.7, -.6], [-.5, -.2], [.4, -h / 2]];
      const a = k.solid(k.shape([[-w / 2, -h / 2], [-w / 2, h / 2], ...crack]), w, h, .8, chat, k.V), b = k.solid(k.shape([[w / 2, h / 2], [w / 2, -h / 2], ...[...crack].reverse()]), w, h, .8, chat, k.V), whole = k.slab(w, h, .8, chat, k.V, {r: 0}), plate = s.group(a, b, whole);
      const reel = k.slab(6.2, 10.9, .6, k.reelMap(k.item(0), 420, 740, {q: 1.4}), k.L, {r: .2}), bolt = k.bolt(15, .9, k.L); s.scene.add(plate, reel, bolt); s.floor(-7.2, .4);
      return (t, now) => {
        const open = arrive(part(t, 1.32, .7)), hit = fall(part(t, 1.02, .3)), off = part(t, 1.42, .35), shake = t > 1.3 && t < 1.6 ? Math.sin(t * 90) * .36 * (1.6 - t) : 0, out = land(part(t, 1.36, .6));
        plate.position.set(shake, .4 - (1 - arrive(part(t, 0, .5))) * 14, 0); plate.rotation.set(-.06, .3 * (1 - part(t, 0, 1.4)) - .1, 0); plate.visible = open < .99; whole.visible = open <= 0; a.visible = b.visible = open > 0;
        a.position.set(-7.5 * open, -1.5 * open * open, -1); a.rotation.set(0, .9 * open, .5 * open); b.position.set(7.5 * open, -1.5 * open * open, -1); b.rotation.set(0, -.9 * open, -.5 * open);
        bolt.visible = hit > 0 && off < 1; bolt.position.set(shake, (1 - hit) * 22 - off * 20, 2.2); bolt.rotation.set(0, .4, .1); reel.visible = t > 1.3; reel.position.set(shake, mix(-1, .5, out), mix(-9, 1, out)); reel.rotation.set(0, mix(-1.1, .22, out) - .35 * part(now, 1.9, 1.9), 0);
        return {lift: 90, back: ground(k, k.field.g, [[[0, 1980], [0, 1620], [1080, 1620], [1080, 1980]], k.field.g === k.V ? k.V2 : k.field.o]), front: c => k.title(c, p.title, 1410, 124, k.D, arrive(part(t, 1.9, .35)))};
      };
    },
  },
  talk: {
    beats: [1.55],
    build(k, p, s) {
      const ask = s.group(k.said(p.request, 8, 3.6, -1, k.V, k.V2, {d: 1, size: .62})), w = 6.4, h = 9.9, done = p.done.filter(Boolean), item = k.item(0);
      const answer = k.map(640, 990, c => {
        k.box(c, 0, 0, 640, 990, k.WH); k.bolt2(c, 90, 100, 90, k.V); k.text(c, p.app, 150, 118, 50, k.D, 'left', {body: true, fit: 440}); const step = Math.min(170, 510 / Math.max(1, done.length));
        done.forEach((line, i) => { c.fillStyle = k.L; c.beginPath(); c.arc(90, 290 + i * step, 40, 0, 7); c.fill(); k.check(c, 90, 292 + i * step, 34, k.on(k.L)); k.text(c, line, 150, 310 + i * step, 56, k.D, 'left', {body: true, fit: 440}); }); if (p.reply) { k.box(c, 50, 800, 540, 110, k.V, 40); k.text(c, p.reply, 320, 876, 60, k.on(k.V), 'center', {fit: 480}); }
      }, {q: 1.3}), card = s.group(k.solid(k.bubble(w, h, 1), w, h, .8, answer, k.edge, {back: k.map(640, 990, c => k.reel(c, item, 640, 990), {q: 1.4, live: k.moves(item)}), backShape: k.bubble(w, h, 1, 1)})); s.scene.add(ask, card); k.wall(-2.6, .13);
      return (t, now) => {
        const turn = glide(part(t, 1.55, .85)); s.size(ask, land(part(t, .05, .45))); ask.position.set(.9, mix(6.2, 13.5, glide(part(t, 1.5, .8))), 0); ask.rotation.y = -.25 + .1 * now;
        s.size(card, land(part(t, .55, .5)) * mix(1, 1.36, turn)); card.position.set(mix(-1, 0, turn), mix(-2.5, .1, turn), 1.5 * Math.sin(turn * PI)); card.rotation.set(0, .22 - turn * (PI + .22) + .18 * part(now, 2.3, 1.3), 0); return {back: ground(k, k.paper.g === k.W ? k.pale : k.paper.g)};
      };
    },
  },
  ui: {
    beats: [.45],
    build(k, p, s) {
      const {T} = s, w = 5.6, h = 9.95, stack = s.group(), item = k.item(0); s.scene.add(stack);
      const glass = (paint, name) => {
        const flat = map => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({transparent: true, depthWrite: false, side: T.DoubleSide, map})), rim = flat(k.map(560, 995, c => { c.fillStyle = '#ffffff14'; c.fillRect(0, 0, 560, 995); c.strokeStyle = k.V3; c.lineWidth = 6; c.strokeRect(6, 6, 548, 983); for (const x of [2, 532]) for (const y of [2, 967]) k.box(c, x, y, 26, 26, k.L, 4); }, {q: 1.3}));
        const label = k.slab(3.1, .95, .3, k.map(310, 95, c => { k.box(c, 0, 0, 310, 95, k.L); k.text(c, name, 155, 66, 54, k.on(k.L), 'center', {fit: 280}); }, {q: 1.5}), k.L2, {r: .2}); s.put(label, -w / 2 + 1.6, h / 2 + .62, .1); label.visible = !!name;
        const layer = s.group(flat(k.map(560, 995, paint, {q: 1.3})), rim, label); stack.add(layer); return {layer, rim, label, name};
      };
      const base = k.slab(w, h, .35, k.map(560, 995, c => k.photo(c, item, 0, 0, 560, 995), {q: 1.2, live: k.moves(item)}), k.V, {r: .1}); stack.add(base);
      const layers = [
        glass(c => { c.lineWidth = 14; c.strokeStyle = k.L; c.beginPath(); c.arc(280, 330, 190, 0, 7); c.stroke(); k.bolt2(c, 456, 160, 150, k.L); }, p.layers[0]),
        glass(c => { const lines = p.words.filter(Boolean); if (lines.length) { k.box(c, 40, 745 - 75 * lines.length, 480, 25 + 65 * lines.length, k.WH, 18); lines.forEach((line, i) => k.text(c, line, 280, 745 - 75 * lines.length + 65 * (i + 1), 64, i ? k.V : k.D, 'center', {fit: 440})); } }, p.layers[1]),
        glass(c => { k.box(c, 40, 860, 480, 86, k.D, 20); for (const i of range(38)) { const q = 10 + 54 * Math.abs(Math.sin(i * 1.9) * .6 + Math.sin(i * .5) * .4); k.box(c, 62 + i * 11.6, 903 - q / 2, 7, q, k.L, 3); } }, p.layers[2])];
      return t => {
        const here = arrive(part(t, 0, .6)), apart = glide(part(t, .45, .8)) - glide(part(t, 2.6, .6)); stack.rotation.set(.2 * apart, -.74 * apart, 0); stack.position.set(mix(0, 2.7, apart), (1 - here) * -18 + .2, mix(0, -4.5, apart)); stack.scale.setScalar(1.12);
        layers.forEach(({layer, rim, label, name}, i) => { label.position.y = h / 2 + .62 + apart * (2 - i) * 1.05; layer.position.z = .25 + i * .06 + apart * (i + 1) * 2.35; rim.material.opacity = apart; label.visible = !!name && apart > .02; s.size(label, land(clamp(apart * 1.6 - .2 * i))); });
        return {back: c => { ground(k, k.night.g)(c); c.fillStyle = k.night.g === k.D ? k.grey(.16) : k.V3; for (let y = 60; y < 1920; y += 80) for (let x = 60; x < 1080; x += 80) c.fillRect(x - 3, y - 3, 6, 6); }};
      };
    },
  },
  cutout: {
    beats: [.1],
    build(k, p, s) {
      const book = s.group(), W = 4.9, H = 7.4, up = [], page = (paint, seed) => k.sheet(W, H, k.print(490, 740, seed, paint, {margin: 0, rough: 0, q: 1.5}), 0, 0, {one: true}); s.scene.add(book);
      const told = page((c, w, h) => { k.box(c, 0, 0, w, h, k.WH); k.bolt2(c, 66, 76, 60, k.V); k.text(c, p.app, 106, 90, 40, k.grey2, 'left', {body: true, fit: 340}); k.box(c, 40, 130, 410, 190, k.V, 30); p.request.forEach((line, i) => k.text(c, line, 70, 210 + i * 70, 56, k.on(k.V), 'left', {fit: 350})); p.plan.forEach((line, i) => { if (line) { const back = i === 1 ? k.L : k.pale; k.box(c, 40, 370 + i * 112, 410, 90, back, 18); k.text(c, line, 66, 431 + i * 112, 50, k.on(back), 'left', {body: true, fit: 360}); } }); }, 3);
      const other = page((c, w, h) => { k.box(c, 0, 0, w, h, k.pale); c.strokeStyle = k.V; c.lineWidth = 7; c.setLineDash([22, 18]); c.beginPath(); c.moveTo(30, 690); c.bezierCurveTo(180, 430, 320, 640, 460, 360); c.stroke(); }, 4); other.position.x = W / 2; told.position.x = -W / 2;
      const front = k.sheet(W, H, k.map(490, 740, c => { k.box(c, 0, 0, 490, 740, k.V); k.bolt2(c, 245, 370, 330, k.L); }), 0, 0, {one: true}); front.rotation.y = PI; front.position.set(-W / 2, 0, -.03); const turned = s.group(told, front), cover = k.slab(W * 2 + .5, H + .5, .3, k.V, k.V2, {r: .15}); cover.position.z = -.25; book.add(cover, turned, other); book.rotation.x = -PI / 2; book.position.y = -5.4;
      const stand = (thing, x, z, h, at, turn = 0) => { const pivot = s.group(thing); thing.position.y = h / 2; pivot.position.set(x, -5.3, z); s.scene.add(pivot); up.push({pivot, at, turn}); }, print = (i, seed, w, h) => k.sheet(w, h, k.print(410, 720, seed, (c, x, y) => k.reel(c, k.item(i), x, y), {margin: 20, q: 1.4, live: k.moves(k.item(i))}), .3);
      stand(k.sheet(9.6, 9.8, k.map(960, 980, c => { for (const [r, fill] of [[478, k.WH], [452, k.L]]) { c.fillStyle = fill; c.beginPath(); c.arc(480, 480, r, 0, 7); c.fill(); k.box(c, 480 - r, 480, 2 * r, 500, fill); } })), 0, -3.1, 9.8, .75);
      if (p.items.length > 1) stand(print(1, 8, 4.1, 7.2), -2.7, -1.7, 7.2, .95, .18); if (p.items.length > 2) stand(print(2, 9, 4.1, 7.2), 2.7, -1.9, 7.2, 1.1, -.2); stand(print(0, 11, 4.7, 8.25), .1, .2, 8.25, 1.3);
      stand(k.sheet(10, 2, k.map(1000, 200, c => { for (const [off, fill] of [[60, k.WH], [78, k.V]]) { c.beginPath(); c.moveTo(0, 200); for (const i of range(41)) c.lineTo(i * 25, off + 30 * Math.sin(i * .55) + 8 * Math.abs(Math.sin(i * 7.3))); c.lineTo(1000, 200); c.closePath(); c.fillStyle = fill; c.fill(); } })), 0, 1.5, 2, 1.45); s.floor(-5.75, .3);
      return t => {
        turned.rotation.y = (1 - glide(part(t, .1, .85))) * (PI - .02); turned.position.z = .03; for (const {pivot, at, turn} of up) { pivot.visible = t > at; pivot.rotation.set(-(1 - land(part(t, at, .55))) * PI / 2, turn, 0); }
        const q = glide(part(t, .5, 2.2)); s.camera.position.set(mix(-7, 3.4, q), mix(13, 3.6, q), mix(20, 24.5, q)); s.camera.lookAt(0, mix(-3.6, -.9, q), 0); return {back: ground(k, k.V3)};
      };
    },
  },
});

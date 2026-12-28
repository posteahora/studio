// The three.js half of the moments kit: a scene with one soft light, slabs with a picture on the front, and the shot as a
// texture. At rest the camera sees exactly the plane z = 0 of 10.8 x 19.2 units, so a slab of that size is the full frame.
import {PI, range} from './_kit.js';

export function makeSolid(k) {
  const T = window.THREE, scene = new T.Scene(), camera = new T.PerspectiveCamera(40, 1080 / 1920, .5, 600), size = Math.min(1080, Math.round(1080 * (window.devicePixelRatio || 1)));
  const renderer = new T.WebGLRenderer({antialias: true, alpha: true}); renderer.setSize(size, Math.round(size * 16 / 9), false); renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  scene.add(new T.AmbientLight('#fff', 2.05));
  const light = new T.DirectionalLight('#fff', 1.45); light.position.set(-8, 16, 16); light.castShadow = true; light.shadow.mapSize.set(2048, 2048);
  Object.assign(light.shadow.camera, {left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 80}); Object.assign(light.shadow, {radius: 6, bias: -.0006, normalBias: .03}); scene.add(light);

  const redraw = []; let width = 1080;
  /** A canvas as a texture; `paint(x)` draws it, again for every frame with `lives`. */
  const canvas = (w, h, paint, lives = false) => {
    const node = Object.assign(document.createElement('canvas'), {width: w, height: h}), x = node.getContext('2d'), map = new T.CanvasTexture(node); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
    let drawn = false; const again = () => { if (drawn && !lives) return; drawn = true; x.clearRect(0, 0, w, h); paint(x); map.needsUpdate = true; }; redraw.push(again); map.paint = again; return map;
  };
  let shown = null; const shot = () => shown ??= canvas(size, Math.round(size * 16 / 9), x => x.drawImage(k.live, 0, 0, size, Math.round(size * 16 / 9)), true);
  const material = m => new T.MeshLambertMaterial(m?.isTexture ? {map: m} : {color: m});
  const outline = (w, h, r) => {
    const s = new T.Shape(), x = -w / 2, y = -h / 2;
    if (!r) { s.moveTo(x, y).lineTo(-x, y).lineTo(-x, -y).lineTo(x, -y).closePath(); return s; }
    s.moveTo(x + r, y).lineTo(-x - r, y); s.absarc(-x - r, y + r, r, -PI / 2, 0); s.lineTo(-x, -y - r); s.absarc(-x - r, -y - r, r, 0, PI / 2); s.lineTo(x + r, -y); s.absarc(x + r, -y - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5); return s;
  };
  const flat = (w, h, r, m) => { const g = new T.ShapeGeometry(outline(w, h, r), 8), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return new T.Mesh(g, material(m)); };
  /** A slab w x h x d with a picture (or a colour) on its front. */
  const slab = (w, h, d, front, {r = 0, side = k.C.dark, back = side} = {}) => {
    const g = new T.Group(), body = new T.Mesh(new T.ExtrudeGeometry(outline(w, h, r), {depth: d, bevelEnabled: false, curveSegments: 8}), material(side)); body.position.z = -d / 2; body.castShadow = true;
    const a = flat(w, h, r, front), b = flat(w, h, r, back); a.position.z = d / 2 + .012; b.rotation.y = PI; b.position.z = -d / 2 - .012; g.add(body, a, b); g.front = a; return g;
  };
  /** A slab that shows the shot exactly as it is: no light falls on it. */
  const shotSlab = (w, h, d, options) => { const m = slab(w, h, d, shot(), options); m.front.material = new T.MeshBasicMaterial({map: shot()}); return m; };
  return {T, scene, camera, canvas, slab, shotSlab, flat, material, outline, range, get shot() { return shot(); },
    start() { camera.position.set(0, 0, 26.4); camera.rotation.set(0, 0, 0); },
    /** The scene, drawn into a 1080x1920 context. `wide`: a frame wider than that, for a squarer box; `lift`: px the whole scene stands higher. */
    draw(target, {wide = 1080, lift = 0} = {}) {
      for (const again of redraw) again();
      if (wide !== width) { width = wide; renderer.setSize(Math.round(size * wide / 1080), Math.round(size * 16 / 9), false); camera.aspect = wide / 1920; }
      if (lift) camera.setViewOffset(wide, 1920, 0, lift, wide, 1920);
      camera.updateProjectionMatrix(); renderer.render(scene, camera); target.drawImage(renderer.domElement, (1080 - wide) / 2, 0, wide, 1920);
    },
    close() { renderer.dispose(); renderer.forceContextLoss?.(); }};
}

// A photograph or a frame of the person's shot turned into a drawing: flat tones, ink lines, and where it is asked for two inks or a
// screen of dots. Worked out in the page from the picture itself, so it needs nothing but a canvas, and the same picture always
// answers the same drawing.
//
//   inked(picture, {width, height, kind, inks}) -> canvas
//
// kind   'colour'  its own colours in a few flat tones, with ink lines
//        'inks'    the tones in the colours of `inks`, from the darkest to the lightest
//        'screen'  ink on paper with a screen of dots between them: inks [ink, paper]
// more   tones (how many), keep (how much of the soft light stays, 0 to 1), strength of the lines, dot (its pitch in pixels)
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

/** The mean of a square of 2r + 1 round every pixel, in one pass along the rows and one down the columns. */
function box(src, w, h, r, out = new Float32Array(src.length), run = new Float32Array(src.length)) {
  const n = 1 / (2 * r + 1);
  for (let y = 0; y < h; y++) {
    const a = y * w, b = a + w - 1; let sum = src[a] * (r + 1); for (let i = 1; i <= r; i++) sum += src[Math.min(b, a + i)];
    for (let x = 0; x < w; x++) { run[a + x] = sum * n; sum += src[Math.min(b, a + x + r + 1)] - src[Math.max(a, a + x - r)]; }
  }
  const last = (h - 1) * w, sums = new Float32Array(w);
  for (let x = 0; x < w; x++) { let s = run[x] * (r + 1); for (let i = 1; i <= r; i++) s += run[Math.min(h - 1, i) * w + x]; sums[x] = s; }
  for (let y = 0; y < h; y++) {
    const a = y * w, plus = Math.min(last, (y + r + 1) * w), minus = Math.max(0, (y - r) * w);
    for (let x = 0; x < w; x++) { out[a + x] = sums[x] * n; sums[x] += run[plus + x] - run[minus + x]; }
  }
  return out;
}
const times = (a, b, out) => { for (let i = 0; i < a.length; i++) out[i] = a[i] * b[i]; return out; };

const spare = new Map();
/** Work arrays of one size, used again for every frame. */
const arrays = n => { if (!spare.has(n)) { if (spare.size > 3) spare.clear(); spare.set(n, Array.from({length: 16}, () => new Float32Array(n))); } return spare.get(n); };

export function inked(picture, {width, height, kind = 'colour', inks = ['#14131F', '#FFFFFF'], tones = 4, keep = .35, colour = 1.25, strength = 1, dot = 5.4, into} = {}) {
  const w = Math.round(width), h = Math.round(height), canvas = into ?? document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const c = canvas.getContext('2d', {willReadFrequently: true}); c.drawImage(picture, 0, 0, w, h);
  const data = c.getImageData(0, 0, w, h), px = data.data, n = w * h, [L, B, G, M, V, a, t1, t2, sL, sB, sG, u, v, x1, x2, run] = arrays(n), k = w / 540;
  for (let i = 0, j = 0; i < n; i++, j += 4) { const r = px[j] / 255, g = px[j + 1] / 255, b = px[j + 2] / 255, l = .299 * r + .587 * g + .114 * b; L[i] = l; B[i] = b - l; G[i] = r - l; }
  // flat areas with their edges kept: every channel is led by the light (He, Sun and Tang, "Guided image filtering")
  const r = Math.max(2, Math.round(7 * k)), eps = .0042;
  box(L, w, h, r, M, run); box(times(L, L, t1), w, h, r, V, run); for (let i = 0; i < n; i++) V[i] = V[i] - M[i] * M[i] + eps;
  const led = (src, out) => {
    const mean = box(src, w, h, r, u, run), both = box(times(L, src, t1), w, h, r, v, run);
    for (let i = 0; i < n; i++) { a[i] = (both[i] - M[i] * mean[i]) / V[i]; t2[i] = mean[i] - a[i] * M[i]; }
    box(a, w, h, r, x1, run); box(t2, w, h, r, x2, run); for (let i = 0; i < n; i++) out[i] = x1[i] * L[i] + x2[i];
  };
  led(L, sL); if (kind === 'colour') { led(B, sB); led(G, sG); }
  // lines: where the light falls off quickly, thick ones and hairlines (Winnemöller, "XDoG")
  const line = V; line.fill(1);
  for (const [size, tau, phi, much] of [[1.5, .975, 88, 1], [.8, .985, 118, .6]]) {
    const near = Math.max(1, Math.round(size * k)), far = Math.max(near + 1, Math.round(size * k * 1.9)); box(sL, w, h, near, t1, run); box(t1, w, h, near, u, run); box(sL, w, h, far, t1, run); box(t1, w, h, far, v, run);
    for (let i = 0; i < n; i++) { const d = u[i] - tau * v[i]; if (d < 0) { const q = 1 + Math.tanh(phi * d) * much * strength; if (q < line[i]) line[i] = Math.max(0, q); } }
  }
  const flat = box(sL, w, h, Math.max(1, Math.round(2 * k)), M, run), bank = inks.map(rgb);
  if (kind === 'screen') {
    const [ink, paper] = [bank[0], bank.at(-1)], p = Math.PI / (dot * k), C = Math.SQRT1_2;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const l = flat[i]; let tone = l > .6 ? 0 : l < .27 ? 1 : 0;
      if (l <= .6 && l >= .27) { const s = (l - .27) / .33, m = (Math.cos((x + y) * C * p) * Math.cos((y - x) * C * p) + 1) / 2; tone = Math.min(1, Math.max(0, (m - .42 - .42 * s) * dot * k * 1.4 + .5)); }
      const q = line[i] * (1 - tone), j = i * 4; px[j] = ink[0] + (paper[0] - ink[0]) * q; px[j + 1] = ink[1] + (paper[1] - ink[1]) * q; px[j + 2] = ink[2] + (paper[2] - ink[2]) * q;
    }
  } else if (kind === 'inks') {
    const steps = bank.length;
    for (let i = 0, j = 0; i < n; i++, j += 4) {
      const at = Math.min(steps - 1, Math.max(0, (flat[i] * 1.08 - .04) * steps - .5)), one = Math.floor(at), q = Math.min(1, Math.max(0, (at - one - .5) * 9 + .5)), A = bank[one], Z = bank[Math.min(steps - 1, one + 1)], ln = line[i];
      for (let m = 0; m < 3; m++) px[j + m] = (A[m] + (Z[m] - A[m]) * q) * ln + bank[0][m] * (1 - ln) * .7;
    }
  } else {
    for (let i = 0, j = 0; i < n; i++, j += 4) {
      const l = flat[i], s = l * tones + .15, f = s % 1, step = (Math.floor(s) + Math.min(1, Math.max(0, (f - .5) * 7 + .5)) - .15) / tones, lit = ((step * (1 - keep) + l * keep + (sL[i] - l) * .8) * 1.1 + .02), cb = sB[i] * colour, cr = sG[i] * colour, ln = line[i];
      px[j] = (lit + cr) * 255 * ln; px[j + 1] = (lit - (.299 * cr + .114 * cb) / .587) * 255 * ln; px[j + 2] = (lit + cb) * 255 * ln;
    }
  }
  c.putImageData(data, 0, 0); return canvas;
}

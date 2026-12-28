// A real clip or picture as the shot: generated footage (Higgsfield), an avatar (HeyGen), b-roll, a photo, a screen
// recording. Fills the frame, or sits in a rounded window with graphics around it. Silent: the video's own voice and
// sounds carry it.
// In a render every frame waits for the clip to stand on exactly that moment (seek returns a promise, the draft player
// waits for it), so the picture never depends on how fast the computer is. In the live preview the clip plays.
// Shared piece: theme-neutral. Put it in "background" (the shot's camera then moves it) or "overlay": both are the full
// 1080x1920 frame. Not in "visual", which is a smaller area and would crop it.
// Props: src ("/projects/<project>/assets/<file>", .mp4 .webm .mov or a picture); from (seconds into the clip where it
// starts); speed (1 = as shot); loop (true: starts again when the clip ends; false: holds its last frame);
// x, y, width, height, radius (the window, frame px; the whole frame by default); focus [x, y] (0-1, the point kept in
// view when the clip is cropped to the window); zoom [from, to] and over (seconds: a slow move into the picture);
// shade (0-1, darkens it under words), shadeFrom ("all", "top", "bottom"); grade (a CSS filter, "contrast(1.05)");
// pop (seconds the window takes to come in, 0 for none); backdrop (a colour behind a window, '' for none).
export const meta = {duration: 4, live: true};
export const defaults = {src: '', from: 0, speed: 1, loop: false, x: 0, y: 0, width: 1080, height: 1920, radius: 0, focus: [.5, .5], zoom: [1, 1.06], over: 4, shade: 0, shadeFrom: 'all', grade: '', pop: 0, backdrop: ''};

const VIDEO = /\.(mp4|webm|mov|m4v)$/i;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const event = (node, name, limit = 15000) => new Promise((ok, bad) => {
  const late = setTimeout(() => done(Error(`The clip did not answer "${name}" in ${limit / 1000} s.`)), limit);
  const fine = () => done(), wrong = () => done(Error('The clip cannot be played. Save it as H.264 .mp4.'));
  const done = error => { clearTimeout(late); node.removeEventListener(name, fine); node.removeEventListener('error', wrong); error ? bad(error) : ok(); };
  node.addEventListener(name, fine, {once: true}); node.addEventListener('error', wrong, {once: true});
});

export async function mount(el, props = defaults) {
  const p = {...defaults, ...props}, query = new URLSearchParams(location.search), exact = query.has('render') && !query.has('embed');
  el.style.background = p.backdrop || 'transparent';
  const box = document.createElement('div'), pan = document.createElement('div');
  Object.assign(box.style, {position: 'absolute', left: p.x + 'px', top: p.y + 'px', width: p.width + 'px', height: p.height + 'px', borderRadius: p.radius + 'px', overflow: 'hidden', background: '#000'});
  Object.assign(pan.style, {position: 'absolute', inset: 0, transformOrigin: `${p.focus[0] * 100}% ${p.focus[1] * 100}%`});
  const fill = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${p.focus[0] * 100}% ${p.focus[1] * 100}%`, filter: p.grade || 'none'};
  // On the library's pages (no `life`) the frame is smaller than 1080: everything is made smaller with it.
  const whole = document.createElement('div');
  Object.assign(whole.style, {position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', transformOrigin: '0 0', transform: 'life' in props ? 'none' : `scale(${(el.clientWidth || 1080) / 1080})`});
  box.append(pan); whole.append(box); el.append(whole);
  if (p.shade > 0) {
    const dark = document.createElement('div'), full = `rgba(0,0,0,${p.shade})`;
    Object.assign(dark.style, {position: 'absolute', inset: 0, background: p.shadeFrom === 'all' ? full : `linear-gradient(${p.shadeFrom === 'top' ? 'to bottom' : 'to top'}, ${full}, rgba(0,0,0,0) 62%)`});
    box.append(dark);
  }
  const dress = t => {
    const k = p.over > 0 ? clamp(t / p.over, 0, 1) : 1, [a, b] = p.zoom;
    pan.style.transform = `scale(${(a + (b - a) * k).toFixed(5)})`;
    if (p.pop > 0) { const s = 1 - Math.pow(1 - clamp(t / p.pop, 0, 1), 3); box.style.transform = `scale(${(.86 + .14 * s).toFixed(4)})`; box.style.opacity = clamp(t / (p.pop * .6), 0, 1); }
  };
  if (!p.src) return {seek: dress};                                                             // nothing chosen yet: an empty window

  if (!VIDEO.test(p.src.split('?')[0])) {
    const pic = new Image(); Object.assign(pic.style, fill); pic.src = p.src; pan.append(pic);
    try { await pic.decode(); } catch { throw Error(`The picture could not be read: ${p.src}`); }
    return {seek: dress};
  }

  // The whole clip is held in memory, so every moment of it can be reached at once.
  const answer = await fetch(p.src); if (!answer.ok) throw Error(`The clip could not be read: ${p.src}`);
  const address = URL.createObjectURL(await answer.blob()), video = document.createElement('video');
  Object.assign(video, {muted: true, playsInline: true, preload: 'auto'});
  const ready = event(video, 'loadeddata'); video.src = address; await ready;
  const length = video.duration, last = Math.max(0, length - .04);
  const at = t => { const s = Math.max(0, p.from + t * p.speed); return p.loop && length > 0 ? s % length : Math.min(s, last); };
  let idle = 0;
  el.__dispose = () => { clearTimeout(idle); video.pause(); video.removeAttribute('src'); video.load(); URL.revokeObjectURL(address); };

  if (!exact) {
    Object.assign(video.style, fill); pan.append(video);
    let before = -1;
    return {seek(t) {
      dress(t);
      const want = at(t), moving = t > before && t - before < .3; before = t;
      if (moving) {                                                                             // playing: the clip runs, and is only corrected when it drifts
        if (Math.abs(video.currentTime - want) > .2) video.currentTime = want;
        video.playbackRate = clamp(p.speed, .1, 8);
        if (video.paused && want < last) video.play().catch(() => {});
        clearTimeout(idle); idle = setTimeout(() => video.pause(), 140);
      } else { video.pause(); if (Math.abs(video.currentTime - want) > .01) video.currentTime = want; }
    }};
  }

  const canvas = document.createElement('canvas'); canvas.width = video.videoWidth; canvas.height = video.videoHeight;
  Object.assign(canvas.style, fill); pan.append(canvas);
  const pen = canvas.getContext('2d');
  let drawn = null, turn = Promise.resolve();
  const show = async want => {
    if (drawn === want) return;
    if (Math.abs(video.currentTime - want) > 1e-4) { const there = event(video, 'seeked'); video.currentTime = want; await there; }
    pen.drawImage(video, 0, 0); drawn = want;
  };
  return {seek(t) { dress(t); const want = at(t); return turn = turn.catch(() => {}).then(() => show(want)); }};
}

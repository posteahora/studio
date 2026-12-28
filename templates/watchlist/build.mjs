// Watch list: a talking-head "N videos to watch" listicle. One small window hangs above the speaker the whole time: a clip
// and the title during the hook, then one video per item (cut in hard just before the item's number word, up until the
// next). The closing ask is the speaker again under a label. Captions run under the chin where there is room.
// The rules it follows are in README.md, "The rules".
import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {extname, join} from 'node:path';
import {chinUnder, hideUnder, screen} from '../_apps.mjs';

const HEIGHT = 520;             // library/ui/apps/moments/pieces/watch-next.js
const CAPTIONS = 1440;          // the captions' lower edge: under the chin, above the app's own caption
const LEAD = .07;                // the card lands two frames before the number is spoken
const NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const bare = s => String(s).toLowerCase().replace(/[^a-z0-9#]/g, '');
const r3 = x => Math.round(x * 1000) / 1000;

export default async function build(ctx) {
  const {spec, dir, project} = ctx, items = spec.items ?? [];
  if (!spec.video) throw Error('The spec needs "video": the recording (cut it first with npm run cut, or add "uncut": true for a clip that is already edited).');
  if (!items.length) throw Error('The spec needs "items": one entry per recommended video.');

  // 1. The footage: 1080x1920, face track, word timings.
  if (!existsSync(join(dir, 'footage.mp4')) || spec.refresh) {
    const args = ['pipeline/footage.mjs', project, ctx.resolve(spec.video)];
    if (spec.words) args.push(ctx.resolve(spec.words));
    args.push('--theme', spec.theme ?? 'modern');
    if (spec.uncut) args.push('--uncut');
    ctx.run('node', args, 'Preparing the footage');
  }
  const words = JSON.parse(readFileSync(join(dir, 'words.json'), 'utf8')).words, faces = JSON.parse(readFileSync(join(dir, 'faces.json'), 'utf8'));
  const duration = faces.duration;

  // 2. When each item starts: "at" (seconds), or the spoken word that opens it ("says", default the item's number).
  let from = 0;
  const starts = items.map((item, i) => {
    if (typeof item.at === 'number') { from = words.findIndex(w => w.start >= item.at); return item.at; }
    const wanted = item.says ? [bare(item.says)] : [String(i + 1), NUMBER_WORDS[i], `#${i + 1}`, i === 1 ? 'to' : null, i === 3 ? 'for' : null].filter(Boolean);
    const j = words.findIndex((w, k) => k >= from && wanted.includes(bare(w.text ?? w.word)) && (item.says || k === 0 || /[.!?,]$/.test(words[k - 1].text ?? '') || w.start - words[k - 1].end > .12 || bare(words[k - 1].text) === 'number' || (words[k + 1]?.start ?? 1e9) - w.start > .25));      // said on its own: after a sentence, a pause, "number", or held before the next word
    if (j < 0) throw Error(`Item ${i + 1}: could not hear where it starts. Give it "at" (seconds) or "says" (the word that opens it). The words: ${words.map(w => `${w.start.toFixed(1)} ${w.text}`).join(' | ')}`);
    from = j + 1;
    return words[bare(words[j - 1]?.text) === 'number' ? j - 1 : j].start;
  });
  const cta = spec.cta === false ? null : (spec.cta ?? {});
  const ctaAt = !cta ? duration : typeof cta.at === 'number' ? cta.at : (() => {
    const tail = words.findIndex((w, k) => k >= from && /[.!?]$/.test(words[k - 1]?.text ?? '') && /^(make|so|and|follow|save|send|share|tag|dm|comment|subscribe|like|if|hit)$/.test(bare(w.text)) && w.start >= duration - 10);
    return tail < 0 ? duration : words[tail].start;
  })();
  const cardIn = starts.map(t => r3(Math.max(0, t - LEAD))), hookEnd = cardIn[0], outroAt = r3(Math.min(duration, Math.max(cardIn.at(-1) + 1, ctaAt - LEAD)));

  // 3. Pictures: the thumbnails and channel pictures are copied in; the hook clip is cut to a few seconds that loop.
  const assets = join(dir, 'assets', 'watchlist'), url = name => `/projects/${project}/assets/watchlist/${name}`;
  mkdirSync(assets, {recursive: true});
  const copyIn = (path, name) => { if (!path) return ''; const file = name + (extname(path) || '.jpg').toLowerCase(); copyFileSync(ctx.resolve(path), join(assets, file)); return url(file); };
  const hook = spec.hook ?? {}, title = [].concat(spec.title ?? []).filter(Boolean);
  let film = hook.image ? copyIn(hook.image, 'hook') : '';
  if (hook.clip) {
    const seconds = ctx.number(hook.seconds, 'hook.seconds', {min: .5, max: 6, fallback: 4}), start = ctx.number(hook.start, 'hook.start', {min: 0, fallback: 0});
    ctx.run('ffmpeg', ['-v', 'error', '-y', '-ss', String(start), '-t', String(seconds), '-i', ctx.resolve(hook.clip), '-an',
      '-vf', 'fps=30,scale=1040:584:force_original_aspect_ratio=increase,crop=1040:584', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-g', '1', '-pix_fmt', 'yuv420p', join(assets, 'hook.mp4')], 'Cutting the hook clip');
    film = url('hook.mp4');
  }
  if (!film) console.warn('No hook clip: the speaker opens alone under the title. Give "hook": {"clip": "<a few seconds of video>"}.');

  // 4. The storyboard. The count at the right of the window says how many are left.
  const opens = Boolean(film) && hookEnd > .8, asks = outroAt < duration - .1, heading = title.join(' '), overlays = [];
  if (opens) overlays.push(screen('watch-next', 0, hookEnd, {label: spec.heading ?? 'Watch next', count: `${items.length} videos`, src: film, title: heading, name: '', value: '', avatar: '', note: ''}, [true, true]));
  else if (title.length && hookEnd > .1) overlays.push({piece: 'overlays/label-tabs', start: 0, end: hookEnd, sound: null, props: {lines: title}});
  items.forEach((item, i) => {
    const n = String(i + 1).padStart(2, '0');
    overlays.push(screen('watch-next', cardIn[i], i + 1 < items.length ? cardIn[i + 1] : outroAt, {
      label: item.label ?? spec.heading ?? 'Watch next', count: `${i + 1} of ${items.length}`, src: copyIn(item.thumbnail, n), avatar: copyIn(item.avatar, `${n}-channel`), title: item.title ?? '', name: item.channel ?? '',
      value: [item.views && `${item.views} views`, item.age].filter(Boolean).join(', '), note: item.duration ?? '', ...((item.dark ?? spec.dark) ? {tone: 'night'} : {}),
    }, [i > 0 || opens, i + 1 < items.length]));
  });
  const lines = cta?.lines?.length ? cta.lines : cta && title.length ? title : null;
  if (asks && lines) overlays.push({piece: 'overlays/label-tabs', start: outroAt, end: duration, sound: null, props: {lines}});

  // The captions run under the chin, over the window's scene, while the chin leaves room for them there.
  const chin = chinUnder(faces, HEIGHT), room = chin <= CAPTIONS - 230, low = (faces.bounds.y + faces.bounds.h) * 1920 > CAPTIONS - 110;
  if (!room) console.warn(`Under the window the speaker's chin stands at y ${chin}: no room for captions below it, so they are left out while a window is up. Record with the phone further back: head about a quarter of the frame's height.`);

  const existing = existsSync(join(dir, 'storyboard.json')) ? JSON.parse(readFileSync(join(dir, 'storyboard.json'), 'utf8')) : {};
  const theme = spec.theme ?? 'modern';
  const storyboard = {
    title: spec.name ?? title.join(' ') ?? project, theme,
    captions: spec.captions ?? 'business-bar',
    captionPlacement: 'fixed',
    captionAt: CAPTIONS,
    ...(room ? {captionsOnGraphics: true} : {captionTrack: [...hideUnder(overlays), ...(asks && low ? [{start: outroAt, end: duration, hide: true}] : [])]}),      // no "plan": the template is the plan
    footage: {...existing.footage, file: 'footage.mp4', duration},
    zooms: [], effects: [], transitions: [],
    overlays,
    sections: [
      ...(hookEnd > .05 ? [{id: 'hook', title: heading || 'Hook', start: 0, end: hookEnd, job: 'hook'}] : []),
      ...items.map((item, i) => ({id: `video-${i + 1}`, title: item.title || `Video ${i + 1}`, start: cardIn[i], end: i + 1 < items.length ? cardIn[i + 1] : outroAt, job: 'demo'})),
      ...(asks ? [{id: 'ask', title: 'The closing ask', start: outroAt, end: duration, job: 'ask'}] : []),
    ],
    template: {id: 'watchlist', items: items.length},
  };
  writeFileSync(join(dir, 'storyboard.json'), JSON.stringify(storyboard, null, 2) + '\n');
  console.log(`Hook 0-${hookEnd}s, ${items.length} cards at ${cardIn.join(', ')}s, closing ask at ${outroAt}s of ${duration}s.`);
}

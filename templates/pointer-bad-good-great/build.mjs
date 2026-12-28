// Pointer, bad, good, great: a talking-head ranking. For each question ("For Writing?") a window hangs above the speaker's
// head with three things in a row, bad, good and great, all blurred. The speaker points at each in turn and names it, and it
// comes into focus on the word. Then the next question, in the same window.
// The rules it follows are in README.md, "The rules".
import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {extname, join} from 'node:path';
import {chinUnder, hideUnder, screen} from '../_apps.mjs';

const HEIGHT = 620;             // library/ui/apps/moments/pieces/three-tiers.js
const LEAD = .07;                // a tile sharpens two frames before its name is spoken
const bare = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const r3 = x => Math.round(x * 1000) / 1000;

export default async function build(ctx) {
  const {spec, dir, project} = ctx, rounds = spec.rounds ?? [];
  if (!spec.video) throw Error('The spec needs "video": the recording (cut it first with npm run cut, or add "uncut": true for a clip that is already edited).');
  if (!rounds.length) throw Error('The spec needs "rounds": one entry per question, each with a "topic" and three "tiers" (bad, good, great).');
  rounds.forEach((round, i) => { if ((round.tiers ?? []).length !== 3) throw Error(`Round ${i + 1} ("${round.topic ?? ''}") needs exactly three "tiers": the bad one, the good one and the great one, in that order.`); });

  // 1. The footage: 1080x1920, face track, word timings.
  if (!existsSync(join(dir, 'footage.mp4')) || spec.refresh) {
    const args = ['pipeline/footage.mjs', project, ctx.resolve(spec.video)];
    if (spec.words) args.push(ctx.resolve(spec.words));
    args.push('--theme', spec.theme ?? 'modern');
    if (spec.uncut) args.push('--uncut');
    ctx.run('node', args, 'Preparing the footage');
  }
  const words = JSON.parse(readFileSync(join(dir, 'words.json'), 'utf8')).words, faces = JSON.parse(readFileSync(join(dir, 'faces.json'), 'utf8'));
  const duration = faces.duration, heard = () => words.map(w => `${w.start.toFixed(1)} ${w.text}`).join(' | ');

  // 2. When each round starts and when each tile is named: "at" (seconds), or the spoken word ("says"). Without either,
  //    a round is found by the last word of its topic ("For Writing?" by "writing") and a tile by the first word of its name.
  let from = 0;
  const find = (wanted, what) => {
    const j = words.findIndex((w, k) => k >= from && bare(w.text ?? w.word) === wanted);
    if (j < 0) throw Error(`${what}: could not hear "${wanted}". Give it "at" (seconds) or "says" (the word that is said). The words: ${heard()}`);
    from = j + 1;
    return words[j].start;
  };
  const when = (entry, fallback, what) => {
    if (typeof entry.at === 'number') { from = Math.max(from, words.findIndex(w => w.start >= entry.at)); return entry.at; }
    return find(bare(entry.says ?? fallback), what);
  };
  const timed = rounds.map((round, i) => {
    const topicWords = String(round.topic ?? '').split(/\s+/).filter(Boolean);
    const start = i === 0 && round.at === undefined && !round.says ? 0 : when(round, topicWords.at(-1), `Round ${i + 1} ("${round.topic ?? ''}")`);
    const reveal = round.tiers.map((tier, k) => when(tier, String(tier.name ?? '').split(/\s+/)[0], `Round ${i + 1}, tile ${k + 1} ("${tier.name ?? ''}")`));
    return {start, reveal};
  });
  const cta = spec.cta === false ? null : (spec.cta ?? {});
  const ctaAt = !cta ? duration : typeof cta.at === 'number' ? cta.at : (() => {
    const tail = words.findIndex((w, k) => k >= from && /[.!?]$/.test(words[k - 1]?.text ?? '') && /^(so|and|follow|save|send|share|tag|dm|comment|subscribe|like|if|hit)$/.test(bare(w.text)) && w.start >= duration - 10);
    return tail < 0 ? duration : words[tail].start;
  })();
  const starts = timed.map((t, i) => r3(i === 0 ? 0 : Math.max(0, t.start - LEAD)));
  const ends = starts.map((_, i) => i + 1 < starts.length ? starts[i + 1] : r3(Math.min(duration, Math.max(timed[i].reveal[2] + .8, ctaAt - LEAD))));

  // 3. Pictures: each tile's picture is copied into the project.
  const assets = join(dir, 'assets', 'tiers'), url = name => `/projects/${project}/assets/tiers/${name}`;
  mkdirSync(assets, {recursive: true});
  const copyIn = (path, name) => { if (!path) return undefined; const file = name + (extname(path) || '.png').toLowerCase(); copyFileSync(ctx.resolve(path), join(assets, file)); return url(file); };

  // The window hangs above the head: the picture sinks until the hair is under it. A face that fills the frame sinks far.
  const chin = chinUnder(faces, HEIGHT);
  if (chin > 1500) console.warn(`Under the window the speaker's chin stands at y ${chin}, where the app writes its own caption. Record with the phone further back: the top of your hair a third of the way down the frame.`);

  // 4. The storyboard: one window for all rounds; its things change on a hard cut.
  const outroAt = ends.at(-1), asks = Boolean(cta?.lines?.length) && outroAt < duration - .1, labels = spec.labels ?? ['Bad', 'Good', 'Great'];
  const overlays = rounds.map((round, i) => screen('three-tiers', starts[i], ends[i], {
    title: round.topic ?? '',
    items: round.tiers.map((tier, k) => ({title: tier.name ?? '', label: labels[k], ...(tier.picture ? {src: copyIn(tier.picture, `${String(i + 1).padStart(2, '0')}-${k + 1}`), logo: tier.logo !== false} : {})})),
    times: timed[i].reveal.map(t => r3(Math.max(0, t - LEAD - starts[i]))),
  }, [i > 0 || starts[0] < .1, i + 1 < rounds.length]));
  if (asks) overlays.push({piece: 'overlays/label-tabs', start: outroAt, end: duration, sound: null, props: {lines: cta.lines}});

  const existing = existsSync(join(dir, 'storyboard.json')) ? JSON.parse(readFileSync(join(dir, 'storyboard.json'), 'utf8')) : {};
  const storyboard = {
    title: spec.name ?? project, theme: spec.theme ?? 'modern',
    captions: spec.captions ?? existing.captions,
    captionTrack: asks ? [...hideUnder(overlays), {start: outroAt, end: duration, hide: true}] : hideUnder(overlays),      // the window carries the words; no "plan": the template is the plan
    footage: {...existing.footage, file: 'footage.mp4', duration},
    zooms: [], effects: [], transitions: [],
    overlays,
    sections: [
      ...rounds.map((round, i) => ({id: `round-${i + 1}`, title: round.topic || `Round ${i + 1}`, start: starts[i], end: ends[i], job: i ? 'pair' : 'hook'})),
      ...(outroAt < duration - .1 ? [{id: 'ask', title: 'The closing ask', start: outroAt, end: duration, job: 'ask'}] : []),
    ],
    template: {id: 'pointer-bad-good-great', rounds: rounds.length},
  };
  writeFileSync(join(dir, 'storyboard.json'), JSON.stringify(storyboard, null, 2) + '\n');
  console.log(`${rounds.length} rounds at ${starts.join(', ')}s, tiles named at ${timed.map(t => t.reveal.map(x => x.toFixed(1)).join('/')).join(', ')}s, closing ask at ${outroAt}s of ${duration}s.`);
}

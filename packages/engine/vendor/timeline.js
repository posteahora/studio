// COPIED from pipeline/timeline.js in this repository.
// Do not edit here. Change pipeline/timeline.js, then run: npm run engine:sync
// Storyboard -> timeline. Shared by the checker (Node), the rough-draft player (browser)
// and the combiner, so all three agree on when every shot and word happens.
//
// A shot has one narration line and several CANDIDATES: alternative pieces that could
// illustrate it. Each candidate is marked draft, usable or rejected in the rough draft.
// The cut uses one usable candidate per shot: the one named by "pick", else the first usable.
//
// Before a voiceover exists, timing is an ESTIMATE from word counts. Once `npm run voice`
// has narrated a shot (and its line has not changed since), the real audio length and
// word timings are used instead.

export const STATUSES = ['draft', 'usable', 'rejected'];
/** Everything a shot's candidate may hold (buildTimeline reads these and nothing else). */
const CANDIDATE_FIELDS = ['visual', 'overlay', 'background', 'effect', 'status'];
/** The field a misspelt key was meant to be ("overlays", "Visual", "backgound"), or undefined. */
function meant(key, fields) {
  const a = key.toLowerCase(), distance = b => {
    let row = Array.from({length: b.length + 1}, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  };
  return fields.find(field => distance(field) <= 2);
}
/** A storyboard is authored JSON: a shot, a candidate or an entry of any list may turn out to be null, a piece id on its own, a number or a list. */
export const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
/** What such a value is, for a message: `null`, `a list`, `an object`, `the text "scenes/x"`, `the number 5`. */
const whatIs = value => value == null ? 'null' : Array.isArray(value) ? 'a list' : isObject(value) ? 'an object' : typeof value === 'string' ? `the text "${value.length > 40 ? value.slice(0, 40) + '…' : value}"` : typeof value === 'number' ? `the number ${value}` : String(value);
/** The entries of a storyboard list that are objects, for code that reads them: an absent list, or one that is not a list, has none. The check names what is left out (entriesOf). */
export const objectsOf = list => Array.isArray(list) ? list.filter(isObject) : [];
/**
 * The entries of a storyboard list that a check can read, each as [entry, position]. A list that is not a list, and
 * each entry in it that is not an object, is one problem (pushed onto `problems`) and is not read, so the rest of the
 * check still runs. `said` names the list ('"overlays"', 'Shot "hook": "sounds"'), `name(i)` names entry i as the
 * list's other messages do ("Overlay 2", 'Shot "hook": sound 1'), and `entry` is [one entry, the list's entries, what
 * an entry is], as in ENTRY.
 */
export function entriesOf(list, problems, said, name, [one, many, is]) {
  if (list == null) return [];
  if (!Array.isArray(list)) { problems.push(`${said} is ${whatIs(list)}, not a list of ${many}. ${is}`); return []; }
  return list.flatMap((value, i) => isObject(value) ? [[value, i]] : (problems.push(`${name(i)}: is ${whatIs(value)}, not ${one}. ${is}`), []));
}
/** What an entry of each storyboard list is: [one entry, the list's entries, what an entry is]. */
const ENTRY = {
  sound: ['a sound', 'sounds', 'A sound is an object with "name" and "at" (seconds).'],
  kick: ['a camera kick', 'camera kicks', 'A camera kick is an object with "at" (seconds into the shot).'],
  overlay: ['an overlay', 'overlays', 'An overlay is an object with "piece", "start" and "end" (seconds).'],
  effect: ['an effect', 'effects', 'An effect is an object with "name" and "at" (seconds).'],
  transition: ['a transition', 'transitions', 'A transition is an object with "name" and "at" (seconds).'],
  layout: ['a layout', 'layouts', 'A layout is an object with "at" (seconds) and "to", the layout it moves to.'],
  zoom: ['a zoom', 'zooms', 'A zoom is an object with "start", "end" (seconds) and "scale".'],
  caption: ['a caption track entry', 'caption track entries', 'A caption track entry is an object with "start", "end" (seconds) and "style".'],
};
/** How much a storyboard may hold: entries in one list, the length of a clip in seconds (two hours), values in all, characters in one text, in one name and in all. */
export const MOST_ENTRIES = 300, LONGEST_CLIP = 7200, MOST_VALUES = 30000, LONGEST_TEXT = 10000, LONGEST_NAME = 200, MOST_TEXT = 300000;
const NAMES = new Set(['piece', 'name', 'theme', 'style', 'id']), TIMES = new Set(['start', 'end', 'at', 'lead', 'duration', 'wordsPerMinute']), PER_WORD = new Set(['emphasis', 'captionBreaks', 'voiceGains']);      // a long talk has more words than entries
/**
 * Problems with how much a storyboard (or its plan) holds. Asked before every other check: those compare entries with each
 * other and run once more for every idea, so their time grows much faster than the storyboard.
 */
export function sizeProblems(storyboard, what = 'storyboard') {
  if (!isObject(storyboard)) return [];
  const problems = [], {footage, ideas} = storyboard, short = key => JSON.stringify(String(key).slice(0, 40));
  const counted = (holder, where) => { for (const [list, value] of Object.entries(holder)) if (Array.isArray(value) && value.length > MOST_ENTRIES && !PER_WORD.has(list)) problems.push(`${where}${short(list)} has ${value.length} entries: a ${what} holds at most ${MOST_ENTRIES} in one list. Keep the ones that matter most.`); };
  if (isObject(footage) && footage.duration !== undefined) {
    if (!Number.isFinite(footage.duration)) problems.push('"footage.duration" is the length of the clip in seconds, as a number.');
    else if (footage.duration > LONGEST_CLIP) problems.push(`"footage.duration" is ${footage.duration} s: a clip is at most ${LONGEST_CLIP} s long (${LONGEST_CLIP / 3600} hours).`);
  }
  counted(storyboard, '');
  if (problems.length) return problems;
  if (Array.isArray(ideas)) ideas.forEach((idea, i) => { if (isObject(idea?.change)) counted(idea.change, `Idea ${i + 1}: `); });
  // Every value, however deep: a list of its own instead of recursion, so that depth costs nothing.
  const open = [[storyboard, false]];      // each with whether it is inside "props", where a piece names its own fields
  for (let values = 0, text = 0; open.length;) {
    const [holder, inProps] = open.pop();
    for (const key of Object.keys(holder)) {
      const value = holder[key], most = NAMES.has(key) ? LONGEST_NAME : LONGEST_TEXT;
      if (++values > MOST_VALUES) return [...problems, `The ${what} holds more than ${MOST_VALUES} values. Make it smaller: fewer entries, and less data in their "props".`];
      if (key.length > LONGEST_NAME) return [...problems, `The ${what} has a field with a name of ${key.length} characters (${short(key)}…): at most ${LONGEST_NAME}.`];
      if (typeof value === 'string' && value.length > most) return [...problems, `${short(key)} holds ${value.length} characters: at most ${most} there. Shorten it, or put it in a file of the project.`];
      text += key.length + (typeof value === 'string' ? value.length : 0);
      if (text > MOST_TEXT) return [...problems, `The ${what} holds more than ${MOST_TEXT} characters of text. Shorten it, or put the long parts in files of the project.`];
      // Times are added up and compared with each other: a text there would be read as a number again each time, or joined to the next.
      if (!inProps && TIMES.has(key) && (typeof value === 'string' || (value !== null && typeof value === 'object'))) return [...problems, `${short(key)} is a number, not ${typeof value === 'string' ? `the text ${short(value.trim())}` : Array.isArray(value) ? 'a list' : 'an object'}.`];
      if (value === null || typeof value !== 'object') continue;
      // The messages repeat a name, so it is a text: a list or an object there would be printed whole, once per message. "style" may be an object.
      if (!inProps && NAMES.has(key) && (Array.isArray(value) || key !== 'style')) return [...problems, `${short(key)} is a text, not ${Array.isArray(value) ? 'a list' : 'an object'}.`];
      if (!inProps && key === 'candidates' && Array.isArray(value) && value.length > MOST_ENTRIES) return [...problems, `"candidates" has ${value.length} entries: a shot holds at most ${MOST_ENTRIES}.`];
      open.push([value, inProps || key === 'props']);
    }
  }
  return problems;
}
/** The first problems of a long list, as many as are worth reading at once: at most 200, and 100000 characters. */
export function firstProblems(problems) {
  const out = []; let room = 100000;
  for (const problem of problems) {
    const text = problem.length > LONGEST_TEXT ? problem.slice(0, LONGEST_TEXT) + '…' : problem;
    if (out.length === 200 || text.length > room) return [...out, `And ${problems.length - out.length} more problems. Fix these first, then check again.`];
    out.push(text); room -= text.length;
  }
  return out;
}
/** The object a field should hold, for a message, from what it holds instead ("visual": "scenes/x" → {"piece": "scenes/x"}). */
const like = (field, value) => `{"${field}": ${typeof value === 'string' ? JSON.stringify(value) : '"…"'}}`;
/** The theme a storyboard uses when it does not name one ("theme": "horror"). */
export const DEFAULT_THEME = 'editorial';
/** Short name of a candidate for lists: its visual, and/or the full-frame background behind it. */
export const describe = c => [c.visual?.piece, ...[c.overlay].flat().map(o => o?.piece && `+ ${o.piece}`), c.background?.piece && (c.visual ? `over ${c.background.piece}` : c.background.piece), c.effect && `+ ${c.effect.name}`].filter(Boolean).join(' ');
export const DEFAULT_FORMAT = {width: 1080, height: 1920, fps: 30};
/** Where a shot's visual sits in a 1080x1920 frame. Keep in step with .visual in draft/player.css. */
// ---------- sound design: sounds follow what happens on screen ----------
// Every event brings its own sound: a whoosh into each cut and transition, a swish on a layout change, a sound for each
// graphic as it lands (picked from its name: a slam stamps, a counter ticks, a card pops, money chimes). Claude places
// nothing by hand unless a moment needs a specific sound: "sounds" in the storyboard are kept as they are, on top.
//   "autoSounds": false        no event sounds (only the storyboard's own "sounds")
//   "sound": "<sfx id>" | null on an overlay, effect, transition or layout: that sound instead (always plays; a riser
//                              starts 1.6 s early and peaks on the moment), or none
// Default: on when the storyboard has no "sounds" list, off when it has one (older storyboards placed every sound by
// hand), unless "autoSounds" says otherwise. Then a taste filter keeps it sparse (event sounds only; hand-placed ones
// always play): TOP (cuts, slams) always; MID needs 0.25 s clear after any sound; LIGHT (pops, ticks, typing) needs
// 0.35 s clear and at most one a second. The same sound is never repeated within 0.25 s (0.12 s for ticks and clicks).
const SOUND_KEYS = [['stamp', /slam|stamp|punch|verdict|stop/], ['coin', /money|cash|coin|price|\$|dollar|revenue/], ['tick', /count|number|stat|meter|timer|clock|progress/],
  ['key_run', /type|typing|prompt|chat|terminal|search|command/], ['ding', /check|success|done|win|approve|tick-?box/], ['swish', /chart|graph|bar|line|arrow|swipe|slide|scroll/],
  ['shutter', /photo|camera|screenshot|snap|poster/], ['notif', /notif|dm|message|comment|bell/], ['glitch', /glitch|tear|rgb|static|vhs/],
  ['impact', /flash|shake|impact|hit|boom/], ['riser', /reveal|fly|zoom|build|rise/], ['pop', /./]];
const SOUND_TIER = {whoosh: 'top', whoosh_fast: 'top', whoosh_low: 'top', impact: 'top', stamp: 'top', trailer_hit: 'top', sub_drop: 'top', punch: 'top',
  swish: 'mid', thump: 'mid', ding: 'mid', coin: 'mid', riser: 'mid', win: 'mid', glitch: 'mid', shutter: 'mid', siren: 'mid', reject: 'mid'};
const soundFor = name => SOUND_KEYS.find(([, re]) => re.test(String(name).toLowerCase()))[0];
const pick = (entry, fallback) => entry.sound === null ? null : entry.sound ?? fallback;

/** Event sounds for a storyboard, already thinned by the taste filter, plus its own "sounds"; sorted by time. */
export function soundCues(storyboard, duration, cutTimes = []) {
  const own = objectsOf(storyboard.sounds).map(x => ({name: x.name, at: x.at, ...(x.gain != null ? {gain: x.gain} : {})}));   // no gain: the mixer's default (settings audio.effects.gain)
  const autoOn = storyboard.autoSounds ?? !storyboard.sounds;      // off: only sounds chosen on an entry play, besides "sounds"
  const auto = [];
  // A sound named on purpose ("sound" on an entry, usually from the visual plan) always plays; a build-up sound starts
  // early so it peaks on its moment (a riser builds for ~1.6 s into the reveal).
  const LEAD = {riser: 1.6};
  const add = (name, at, trim = 0, chosen = false) => {   // trim: dB against the default effect level (settings audio.effects.gain)
    if (!name || (!autoOn && !chosen)) return; at -= chosen ? LEAD[name] ?? 0 : 0;
    if (at >= -.5 && at < duration) auto.push({name, at: +Math.max(0, at).toFixed(3), ...(trim ? {trim} : {}), auto: true, ...(chosen ? {chosen} : {})});
  };
  const own_ = (entry, fallback) => [pick(entry, fallback), entry.sound !== undefined && entry.sound !== null];
  for (const at of cutTimes) add('whoosh', at - .08);
  // objectsOf: the check calls this before it has named a malformed entry, so such an entry gets no sound here.
  for (const t of objectsOf(storyboard.transitions)) { const [n, c] = own_(t, 'whoosh'); add(n, c ? t.at : t.at - .08, 0, c); }
  objectsOf(storyboard.layouts).filter(l => l.at > .2).forEach((l, i) => { const [n, c] = own_(l, ['swish', 'whoosh_low'][i % 2]); add(n, l.at, 0, c); });   // alternate, so a run of moves does not repeat one sound
  for (const o of objectsOf(storyboard.overlays)) {
    if (o.end - o.start > 8 && !o.cutaway && o.sound === undefined) continue;      // furniture that stays up (corner labels, a frame): no sound
    const [n, c] = own_(o, o.cutaway ? 'whoosh' : soundFor(o.piece)); add(n, o.start, o.cutaway || c ? 0 : -2, c);
  }
  for (const e of objectsOf(storyboard.effects)) { const [n, c] = own_(e, /glitch|flash|shake|impact|tear|poster|fly|slice/.test(e.name) ? soundFor(e.name) : null); add(n, e.at, 0, c); }
  const kept = [], last = {}, light = [], own_at = own.map(x => x.at);
  let lastAny = -9;
  for (const c of auto.sort((a, b) => a.at - b.at)) {
    const tier = SOUND_TIER[c.name] ?? 'light', t = c.at;
    if (c.chosen) { last[c.name] = t; lastAny = t; kept.push(c); continue; }        // chosen on purpose: always plays
    if (own_at.some(a => Math.abs(a - t) < .25)) continue;                       // a hand-placed sound already marks this moment
    if (t - (last[c.name] ?? -9) < (['tick', 'click', 'key_run'].includes(c.name) ? .12 : .25)) continue;
    if (tier === 'mid' && t - lastAny < .25) continue;
    if (tier === 'light') { while (light.length && t - light[0] >= 1) light.shift(); if (t - lastAny < .35 || light.length) continue; light.push(t); }
    last[c.name] = t; lastAny = t; kept.push(c);
  }
  return [...own, ...kept].sort((a, b) => a.at - b.at);
}

export const VISUAL_REGION = {x: 60, y: 380, width: 960, height: 960};
const EFFECT_PLACES = ['in', 'out', 'all', 'pulse'];
const LEAD = .1;      // silence before a shot's narration starts
const TAIL = .3;      // breathing room after it ends

/** Index of the candidate that goes into the cut, or -1 if the shot has no usable candidate yet (or is not a shot at all: the checks call this before checkStoryboard has spoken). */
export function pickOf(shot) {
  const candidates = Array.isArray(shot?.candidates) ? shot.candidates : [];
  if (Number.isInteger(shot?.pick) && candidates[shot.pick]?.status === 'usable') return shot.pick;
  return candidates.findIndex(candidate => candidate?.status === 'usable');
}

/**
 * Which voice narrates a shot storyboard.
 *
 * @param storyboard  parsed storyboard.json
 * @param voice       parsed voice/voice.json if narration has been generated, else null
 * @param settings    parsed user settings (voice.provider)
 * */
export const voiceProvider = (storyboard, voice, settings) => storyboard.voice?.provider ?? (voice?.provider === 'recorded' ? 'recorded' : settings?.voice?.provider);

/**
 * The narration as the stretches of sound a player plays.
 *
 * A clip per shot is a stretch each. Shots that follow each other on one track are ONE
 * stretch from `offset` in the file.
 */
export function voiceRuns(shots) {
  const runs = [];
  for (const {audio} of shots) {
    if (!audio) continue;
    const last = runs.at(-1), follows = last && audio.offset != null && last.file === audio.file && Math.abs(last.at + last.duration - audio.at) < .001 && Math.abs(last.offset + last.duration - audio.offset) < .001;
    if (follows) last.duration = audio.at + audio.duration - last.at; else runs.push({...audio});
  }
  return runs;
}

/**
 * @param storyboard  parsed storyboard.json
 * @param cut         'all' (every shot, showing its pick or else its first candidate that is not rejected) or
 *                    'usable' (only shots that have a usable candidate, showing the pick)
 * @param voice       parsed voice/voice.json if narration has been generated, else null
 * @param viewing     {shotId: candidateIndex} to look at a specific candidate (cut 'all' only)
 */
export function buildTimeline(storyboard, cut = 'all', voice = null, viewing = {}) {
  const wpm = storyboard.wordsPerMinute ?? 160;
  // The user's own recording is ONE track (voice.track, cut by `npm run voice <project> -- --from <recording>`): each
  // shot is a stretch of it, so the recording sets the pace and no lead, tail or minimum is added.
  const isRecordedVoice = Boolean(voice?.track);
  // "lead": seconds of silence before each shot's narration (default LEAD). 0 for tight, fast edits: the cut lands on the first word.
  const lead = isRecordedVoice ? 0 : storyboard.lead ?? LEAD;
  const chosen = storyboard.shots.filter(shot => cut === 'usable' ? pickOf(shot) >= 0 : true);
  let cursor = 0;
  const shots = chosen.map(shot => {
    // With nothing usable yet, show the first candidate that has not been rejected.
    const fallback = Math.max(0, shot.candidates.findIndex(candidate => candidate.status !== 'rejected'));
    const pick = pickOf(shot), index = cut === 'usable' ? pick : viewing[shot.id] ?? (pick >= 0 ? pick : fallback);
    const candidate = shot.candidates[index];
    const tokens = (shot.narration || '').split(/\s+/).filter(Boolean);
    const spoken = voice?.shots?.[shot.id], narrated = Boolean(spoken && spoken.text === (shot.narration || '').trim());
    let duration, words, audio = null;
    if (narrated) {
      const clip = lead + spoken.duration;
      duration = isRecordedVoice ? (!spoken.runsOn && shot.duration > clip + .1 ? shot.duration : clip) : shot.duration ?? Math.max(1.5, clip + TAIL);
      words = spoken.words.map(w => ({text: w.text, start: cursor + lead + w.start, end: cursor + lead + w.end}));
      audio = isRecordedVoice ? {file: voice.track.file, at: cursor, offset: spoken.start, duration: spoken.duration} : {file: spoken.file, at: cursor + lead, duration: spoken.duration};
    } else {
      const speech = tokens.length / wpm * 60;
      duration = shot.duration ?? Math.max(1.5, speech + lead + TAIL);
      // Longer words take longer to say: share the speech time by letter count.
      const weights = tokens.map(word => word.length + 2), total = weights.reduce((a, b) => a + b, 0) || 1;
      let at = cursor + lead;
      words = tokens.map((text, i) => { const start = at; at += speech * weights[i] / total; return {text, start, end: at}; });
    }
    for (const word of words) word.shotEnd = cursor + duration;   // captions never linger across the cut
    // Optional caption marks per shot: "emphasis": {"word": level} (matched without punctuation, any case) and
    // "tone": "light" (the picture is light, so a style may draw dark type). Styles that ignore them are unaffected.
    const marks = Object.fromEntries(Object.entries(shot.emphasis ?? {}).map(([k, v]) => [k.toLowerCase(), v]));
    for (const word of words) {
      const level = marks[word.text.replace(/[^\p{L}\p{N}'+-]/gu, '').toLowerCase()];
      if (level) word.emph = level;
      if (shot.tone) word.tone = shot.tone;
    }
    // With a transition into it, a full screen stands open from its first frame instead of opening by itself.
    const visual = shot.transition && candidate.visual?.piece ? {...candidate.visual, props: {...candidate.visual.props, opened: true}} : candidate.visual;
    const placed = {...shot, visual, overlay: candidate.overlay, background: candidate.background, effect: candidate.effect, status: candidate.status ?? 'draft',
      candidateIndex: index, picked: index === pick, start: cursor, end: cursor + duration, words, audio, narrated};
    cursor += duration;
    return placed;
  });
  const estimated = shots.filter(shot => shot.narration && !shot.narrated).length;
  // Sound effects: the storyboard's own ("at" = seconds into the video) and each shot's ("at" = seconds into that shot).
  const sounds = [...soundCues(storyboard, cursor, shots.slice(1).map(shot => shot.start)),
    ...shots.flatMap(shot => (shot.sounds ?? []).map(x => ({name: x.name, at: +(shot.start + x.at).toFixed(3), ...(x.gain != null ? {gain: x.gain} : {})})))]
    .filter(x => x.at >= 0 && x.at < cursor).sort((a, b) => a.at - b.at);
  return {duration: cursor, shots, words: shots.flatMap(shot => shot.words), sounds, music: storyboard.music ?? null, voiceLufs: storyboard.voiceLufs, voiceEq: storyboard.voiceEq ?? null, format: {...DEFAULT_FORMAT, ...storyboard.format}, estimated};
}

/**
 * Effect events for the combiner, in whole frames. An effect touches only the visual
 * region, so captions and headlines stay readable.
 */
export function effectPlan(timeline, scale = 1) {
  const {fps} = timeline.format, events = [];
  for (const shot of timeline.shots) {
    if (!shot.effect) continue;
    const where = shot.effect.where ?? 'in', length = where === 'all' ? shot.end - shot.start : Math.min(shot.effect.seconds ?? .5, shot.end - shot.start);
    const from = where === 'out' ? shot.end - length : where === 'pulse' ? (shot.start + shot.end - length) / 2 : shot.start;
    // With no square visual, the shot is a full-frame card, so the effect covers the whole frame.
    events.push({effect: shot.effect.name, amount: shot.effect.amount ?? .5, where, full: !shot.visual, start: Math.round(from * fps), end: Math.round((from + length) * fps), ...(shot.effect.props ? {props: shot.effect.props} : {})});
  }
  const roi = Object.fromEntries(Object.entries(VISUAL_REGION).map(([key, value]) => [key, Math.round(value * scale)]));
  return {fps, roi, events};
}

/**
 * Shader transitions for the combiner, in whole frames. A shot's "transition" is the one INTO it
 * from the shot before; unlike an effect it covers the whole frame, since everything changes at a cut.
 */
export function transitionPlan(timeline) {
  const {fps} = timeline.format, cuts = [];
  timeline.shots.forEach((shot, i) => {
    const before = timeline.shots[i - 1];
    if (!shot.transition || !before) return;
    const seconds = Math.min(shot.transition.seconds ?? .5, shot.end - shot.start, before.end - before.start);   // at most half of it falls in either shot
    cuts.push({name: shot.transition.name, frame: Math.round(shot.start * fps), frames: Math.max(2, Math.round(seconds * fps)), params: shot.transition.params, ...(shot.transition.theme ? {theme: shot.transition.theme} : {})});
  });
  return {fps, cuts};
}
/** Problems with one {"name", "seconds"} transition. */
function checkTransition(transition, label, library) {
  const problems = [], names = [...(library.transitions ?? [])];
  if (!names.includes(transition?.name)) problems.push(`${label}: transition "${transition?.name}" is not in the theme. ${names.length ? 'Options: ' + names.join(', ') + '.' : 'This theme has no transitions.'}`);
  if (transition?.seconds != null && !(transition.seconds >= .1 && transition.seconds <= 3)) problems.push(`${label}: transition "seconds" must be between 0.1 and 3.`);
  problems.push(...optionProblems(transition?.params, label, 'params'));
  return problems;
}
const OPTION_NUMBERS = ['cut', 'top', 'bottom', 'line_at'], finite = v => typeof v === 'number' && Number.isFinite(v), share = v => finite(v) && v >= 0 && v <= 1;
/** Problems with the options of a transition ("params") or an effect ("props"): an object, with numbers where a place in the frame is named. */
function optionProblems(options, label, field) {
  if (options == null) return [];
  if (typeof options !== 'object' || Array.isArray(options)) return [`${label}: "${field}" must be an object, e.g. {"amount": 0.5}.`];
  const problems = OPTION_NUMBERS.filter(k => options[k] != null && !(k === 'line_at' ? share : finite)(options[k])).map(k => `${label}: "${field}.${k}" must be a number from 0 to 1 (a height in the frame).`);
  if (options.eye != null && !(Array.isArray(options.eye) && options.eye.length === 2 && options.eye.every(share))) problems.push(`${label}: "${field}.eye" must be two numbers from 0 to 1, [x, y]: where the round of the letter is in the frame.`);
  if (options.box != null && !(Array.isArray(options.box) && options.box.length === 4 && options.box.every(finite))) problems.push(`${label}: "${field}.box" must be four numbers, [x, y, width, height].`);
  return problems;
}

/** The lists whose entries are events a sound can follow, each with how its other messages name an entry. */
const EVENT_LISTS = [['overlays', 'Overlay', ENTRY.overlay], ['effects', 'Effect', ENTRY.effect], ['transitions', 'Transition', ENTRY.transition], ['layouts', 'Layout', ENTRY.layout]];
/** "sound" names on overlays, effects, transitions and layouts must be in library/_shared/sfx (or null for none). */
function eventSoundProblems(storyboard, sfx) {
  const problems = [];
  // An entry that is not an object, or a list that is not a list, is named where that list is checked.
  for (const [kind] of EVENT_LISTS) (Array.isArray(storyboard[kind]) ? storyboard[kind] : []).forEach((x, i) => {
    if (isObject(x) && x.sound && sfx && sfx.size && !sfx.has(x.sound)) problems.push(`${kind} ${i + 1}: "sound": "${x.sound}" is not in library/_shared/sfx. Options: ${[...sfx].join(', ')}, or null for none.`);
  });
  const level = storyboard.voiceLufs;
  if (level !== undefined && level !== null && !(typeof level === 'number' && level >= -30 && level <= -5)) problems.push(`"voiceLufs" is the voice's loudness, a number from -30 to -5 (leave it out for the user's own level), got ${JSON.stringify(level).slice(0, 60)}.`);
  return problems;
}

/** Problems that would stop a storyboard from playing. `library` = {pieces, captions, effects, transitions: Sets}. */
export function checkStoryboard(storyboard, library, sfx = null, libraryOf = null) {
  // a piece or transition may name a second theme ("theme"): it is checked against that theme's library
  const libFor = theme => theme && libraryOf ? libraryOf(theme) : library;
  const problems = [];
  // Sound effects: the storyboard's ("at" in seconds into the video) and each shot's ("at" into the shot).
  const shots = (Array.isArray(storyboard.shots) ? storyboard.shots : []).filter(isObject);      // an entry that is not a shot is named below, once
  const soundSets = [['', storyboard.sounds], ...shots.map(shot => [`Shot "${shot.id}": `, shot.sounds])];
  for (const [where, list] of soundSets) for (const [x, i] of entriesOf(list, problems, `${where}"sounds"`, i => `${where}sound ${i + 1}`, ENTRY.sound)) {
    if (sfx && sfx.size && !sfx.has(x.name)) problems.push(`${where}sound ${i + 1}: "${x.name}" is not in library/_shared/sfx. Options: ${[...sfx].join(', ')}.`);
    if (!(x.at >= (where ? -1 : 0))) problems.push(`${where}sound ${i + 1} (${x.name}): needs "at" in seconds.`);
    if (x.gain != null && !(x.gain <= 0 && x.gain >= -60)) problems.push(`${where}sound ${i + 1} (${x.name}): "gain" is in dB, between -60 and 0.`);
  }
  problems.push(...eventSoundProblems(storyboard, sfx));
  // A shot video does not draw these lists, but their entries still bring sounds (soundCues): each must be an object.
  for (const [kind, label, entry] of EVENT_LISTS) entriesOf(storyboard[kind], problems, `"${kind}"`, i => `${label} ${i + 1}`, entry);
  for (const shot of shots) for (const [k] of entriesOf(shot.camera?.kicks, problems, `Shot "${shot.id}": camera "kicks"`, i => `Shot "${shot.id}": camera kick ${i + 1}`, ENTRY.kick)) if (!(k.at >= 0)) problems.push(`Shot "${shot.id}": camera kick needs "at" in seconds into the shot.`);
  if (!storyboard.title) problems.push('Missing "title".');
  if (!Array.isArray(storyboard.shots) || storyboard.shots.length === 0) return [...problems, 'A storyboard needs at least one shot in "shots".'];
  if (storyboard.captions && !library.captions.has(storyboard.captions)) problems.push(`Unknown caption style "${storyboard.captions}". Options: ${[...library.captions].join(', ')}.`);
  const seen = new Set();
  storyboard.shots.forEach((shot, i) => {
    if (!isObject(shot)) { problems.push(`Shot ${i + 1}: is ${whatIs(shot)}, not a shot. A shot is an object with "id", "narration" (or "duration") and "candidates".`); return; }
    const name = shot.id ? `Shot "${shot.id}"` : `Shot ${i + 1}`;
    if (!shot.id || !/^[a-z0-9-]+$/.test(shot.id)) problems.push(`${name}: needs an "id" made of lowercase letters, digits and dashes.`);
    else if (seen.has(shot.id)) problems.push(`${name}: duplicate id.`);
    seen.add(shot.id);
    if (!shot.narration && !shot.duration) problems.push(`${name}: needs "narration" (to estimate its length) or an explicit "duration".`);
    if (shot.transition) problems.push(...(i === 0 ? [`${name}: the first shot has no shot before it to transition from.`]
      : !isObject(shot.transition) ? [`${name}: "transition" is ${whatIs(shot.transition)}, not a transition. A shot's "transition" is an object with "name" (and "seconds"): ${like('name', shot.transition)}.`]
      : checkTransition(shot.transition, name, libFor(shot.transition.theme))));
    if (!Array.isArray(shot.candidates) || shot.candidates.length === 0) { problems.push(`${name}: needs "candidates", a list of one or more pieces to try for this line.`); return; }
    if (shot.pick != null && !(Number.isInteger(shot.pick) && shot.pick >= 0 && shot.pick < shot.candidates.length)) problems.push(`${name}: "pick" must be the position of one of its candidates (0 is the first).`);
    shot.candidates.forEach((candidate, n) => {
      const label = `${name}, candidate ${n + 1}`;
      // null, a piece id on its own, a number or a list: one problem that says what a candidate is, and nothing else is read from it.
      if (!isObject(candidate)) { problems.push(`${label}: is ${whatIs(candidate)}, not a candidate. A candidate is an object with ${CANDIDATE_FIELDS.map(f => `"${f}"`).join(', ')}.`); return; }
      // A key the renderer does not read is dropped without a word ("overlays" for "overlay"): say so here instead.
      for (const key of Object.keys(candidate).filter(key => !CANDIDATE_FIELDS.includes(key))) {
        const near = meant(key, CANDIDATE_FIELDS);
        problems.push(`${label}: "${key}" is not a candidate field, so it would not be drawn.${near ? ` Did you mean "${near}"?` : ''} A candidate has ${CANDIDATE_FIELDS.map(f => `"${f}"`).join(', ')}.`);
      }
      if (candidate.status && !STATUSES.includes(candidate.status)) problems.push(`${label}: status must be one of ${STATUSES.join(', ')}.`);
      if (candidate.effect && !isObject(candidate.effect)) problems.push(`${label}: "effect" is ${whatIs(candidate.effect)}, not an effect. An "effect" is an object with "name" (and "amount", "where"): ${like('name', candidate.effect)}.`);
      else if (candidate.effect) {
        if (!library.effects.has(candidate.effect.name)) problems.push(`${label}: effect "${candidate.effect.name}" cannot be used in a storyboard. Options: ${[...library.effects].join(', ')}.`);
        if (candidate.effect.amount != null && !(candidate.effect.amount >= 0 && candidate.effect.amount <= 1)) problems.push(`${label}: effect amount must be between 0 and 1.`);
        if (candidate.effect.where && !EFFECT_PLACES.includes(candidate.effect.where)) problems.push(`${label}: effect "where" must be one of ${EFFECT_PLACES.join(', ')}.`);
      }
      // A slot holds {"piece": …} ("overlay" may also hold a list of them); null or absent is empty. Anything else (a piece
      // id on its own, a number, a list) would draw nothing there without a word: one problem, with what to write instead.
      const notAPiece = (where, value, what) => `${label}: ${where} is ${whatIs(value)}, not a piece, so nothing would be drawn there. ${what} is an object with a "piece" id from the library: ${like('piece', value)}.`;
      const malformed = slot => candidate[slot] != null && !isObject(candidate[slot]) && !(slot === 'overlay' && Array.isArray(candidate[slot]));
      for (const slot of ['visual', 'overlay', 'background']) {
        if (malformed(slot)) { problems.push(notAPiece(`"${slot}"`, candidate[slot], slot === 'overlay' ? 'An "overlay" (or each entry of a list of them)' : `A "${slot}"`)); continue; }
        // "overlay" may be a list of full-frame graphics, drawn in order
        if (slot === 'overlay' && Array.isArray(candidate.overlay)) {
          candidate.overlay.forEach((o, k) => {
            if (!isObject(o)) problems.push(notAPiece(`overlay ${k + 1}`, o, 'Each entry of "overlay"'));
            else if (!o.piece || !libFor(o.theme).pieces.has(o.piece)) problems.push(`${label}: overlay piece "${o.piece}" is not in the ${o.theme ?? 'storyboard'} theme.`);
          });
          continue;
        }
        const piece = candidate[slot]?.piece;
        // A full-frame background card can stand on its own; otherwise the shot needs a visual. A malformed background is named above instead.
        if (slot === 'visual' && !piece && !candidate.background?.piece && !malformed('background')) problems.push(`${label}: needs a "visual" (or a full-frame "background") with a "piece" id from the library.`);
        if (piece && !libFor(candidate[slot].theme).pieces.has(piece)) problems.push(`${label}: ${slot} piece "${piece}" is not in the ${candidate[slot].theme ?? 'storyboard'} theme.`);
      }
    });
  });
  return problems;
}

// ---------- footage mode: one recorded clip with graphics superimposed ----------
// {"footage": {"file", "duration", "look"}, "zooms": [...], "overlays": [...], "effects": [...], "transitions": [...]}

const smoothstep = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** The face box at time t from a faces.json track ([[t, x, y, w, h], ...], 0..1 of the frame). */
export function faceAt(track, t) {
  if (!track?.length) return {x: .3, y: .2, w: .4, h: .25};
  let i = track.findIndex(s => s[0] > t); if (i < 0) i = track.length - 1;
  const a = track[Math.max(0, i - 1)], b = track[i], q = b[0] > a[0] ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0;
  const mix = k => a[k] + (b[k] - a[k]) * q;
  return {x: mix(1), y: mix(2), w: mix(3), h: mix(4)};
}
/** Whether the tracker saw a face near time t. Where the footage shows no face (black under an app screen, a cutaway
 *  clip) the track has no samples or only held boxes (age [5] > 0.2 s), and faceAt holds the nearest face across them, which is right for steering a
 *  zoom but wrong for checking what covers the face. */
export function faceSeen(track, t, gap = .3) {
  if (!track?.length) return true;          // no track at all: the placeholder face stands in
  let lo = 0, hi = track.length - 1;
  while (lo < hi) { const m = (lo + hi) >> 1; if (track[m][0] < t) lo = m + 1; else hi = m; }
  const near = lo > 0 && Math.abs(track[lo - 1][0] - t) < Math.abs(track[lo][0] - t) ? track[lo - 1] : track[lo];
  return Math.abs(near[0] - t) <= gap && !(near[5] > .2);     // [5]: seconds since a real detection (a held box; QA only, so strict)
}
/**
 * The point the zoom at time t grows from, 0..1 of the footage. It brings the speaker's face to the middle of the width, as far
 * as the edges of the footage allow, and keeps the eyes at their height. The camera aims once, at where the face is on average
 * while the zoom lasts: following every sample of the track would make the picture tremble.
 */
function aimOf(storyboard, track, zoom) {
  // Zooms that overlap are one camera move, so they share their aim and their closest point.
  let from = zoom.start, to = zoom.end, peak = zoom.scale;
  for (const z of [...storyboard.zooms].sort((a, b) => a.start - b.start)) if (z.start < to && z.end > from) { from = Math.min(from, z.start); to = Math.max(to, z.end); peak = Math.max(peak, z.scale); }
  const during = (track ?? []).filter(s => s[0] >= from && s[0] <= to), seen = during.filter(s => !(s[5] > .2)), used = seen.length ? seen : during;
  const held = faceAt(track, zoom.start), mean = middle => used.reduce((sum, s) => sum + middle(s), 0) / used.length;
  const x = used.length ? mean(s => s[1] + s[3] / 2) : held.x + held.w / 2, y = used.length ? mean(s => s[2] + s[4] / 2) : held.y + held.h / 2;
  return {cx: peak > 1 ? Math.max(0, Math.min(1, (peak * x - .5) / (peak - 1))) : x, cy: y};
}
/** Punch-in at time t: {scale, cx, cy}. Zooms ease in and out and push toward the speaker's face (aimOf). */
export function zoomAt(storyboard, track, t) {
  let scale = 1, closest = null;
  for (const zoom of storyboard.zooms ?? []) {
    // "ramp" eases both ends; "rampIn" / "rampOut" set one end, and 0 is a hard punch (for a zoom that starts or stops on a jump cut).
    const half = (zoom.end - zoom.start) / 2, into = Math.min(zoom.rampIn ?? zoom.ramp ?? .22, zoom.rampIn != null ? 2 * half : half), out = Math.min(zoom.rampOut ?? zoom.ramp ?? .22, zoom.rampOut != null ? 2 * half - (zoom.rampIn != null ? into : 0) : half);
    if (t < zoom.start - 1e-6 || t >= zoom.end - 1e-6) continue;
    const edge = (x, ramp) => ramp > 0 ? smoothstep(x / ramp) : 1;
    const now = 1 + (zoom.scale - 1) * Math.min(edge(t - zoom.start, into), edge(zoom.end - t, out));
    if (now > scale) { scale = now; closest = zoom; }
  }
  const face = faceAt(track, t);
  return {scale, ...(closest ? aimOf(storyboard, track, closest) : {cx: face.x + face.w / 2, cy: face.y + face.h / 2})};
}
/** Where a point (0..1) of the footage lands once the zoom at time t is applied. */
export const zoomed = (zoom, x, y) => ({x: (x - zoom.cx) * zoom.scale + zoom.cx, y: (y - zoom.cy) * zoom.scale + zoom.cy});

export function buildFootageTimeline(storyboard, words = [], faces = null) {
  const format = {...DEFAULT_FORMAT, ...storyboard.format}, duration = storyboard.footage.duration;
  // An overlay that ends after the clip does is simply still up on the last frame (it does not play its exit).
  // "behind": "around" (pieces that wrap round the speaker, e.g. a ring of cards) plays as two overlays: the far half of
  // the piece behind the person and the near half in front of them (the piece draws one half for props.part).
  // A transition on the cut where a full screen starts or ends does the opening or the closing: the piece stands open there.
  const cutTimes = Float64Array.from(storyboard.transitions ?? [], t => Number(t.at)).sort();
  const cutAt = at => { let lo = 0, hi = cutTimes.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (cutTimes[mid] <= at - .1) lo = mid + 1; else hi = mid; } return lo < cutTimes.length && cutTimes[lo] < at + .1; };
  const overlays = (storyboard.overlays ?? []).flatMap((o, i) => {
    const one = {...o, index: i, life: o.end - o.start, end: Math.min(o.end, duration), ...(o.cutaway && !o.cell && (cutAt(o.start) || cutAt(o.end)) ? {props: {...o.props, ...(cutAt(o.start) ? {opened: true} : {}), ...(cutAt(o.end) ? {stays: true} : {})}} : {})};
    return o.behind !== 'around' ? [one] : [{...one, behind: 'person', props: {...o.props, part: 'back'}}, {...one, behind: false, props: {...o.props, part: 'front'}}];
  });
  // Effects change the footage only, so captions and graphics stay sharp and in place. "layer": "all" opts an effect into hitting everything.
  const events = (storyboard.effects ?? []).map(e => ({effect: e.name, amount: e.amount ?? .6, where: e.where ?? 'pulse', layer: e.layer === 'all' ? 'all' : 'footage', start: Math.round(e.at * format.fps), end: Math.round((e.at + (e.seconds ?? .3)) * format.fps), ...(e.theme ? {theme: e.theme} : {}), ...(e.props ? {props: e.props} : {})}));
  // A picture that parts along a line parts under the chin, where the face stands just before the cut.
  const underChin = at => { const f = faces?.track?.length ? faceInFrame(storyboard, faces.track, Math.max(0, at - 1 / format.fps), format) : null; return f ? {cut: Math.round(Math.min(.8, Math.max(.4, f.y + f.h + .035)) * 1000) / 1000} : {}; };
  // Shader transitions sit on a cut in the picture, e.g. where a full-screen cutaway starts or ends.
  const cuts = (storyboard.transitions ?? []).map(t => ({name: t.name, frame: Math.round(t.at * format.fps), frames: Math.max(2, Math.round((t.seconds ?? .4) * format.fps)), params: ['frame_cut', 'bolt_crack', 'open_on_line'].includes(t.name) && t.params?.cut == null ? {...t.params, ...underChin(t.at)} : t.params, ...(t.theme ? {theme: t.theme} : {})}));
  // Caption words may be marked from the storyboard: "emphasis" (word numbers, or {number: level}; level 2 stands alone) and "captionBreaks" (a new phrase starts at these words).
  const levels = Array.isArray(storyboard.emphasis) ? Object.fromEntries(storyboard.emphasis.map(i => [i, 1])) : storyboard.emphasis ?? {}, breaks = new Set(storyboard.captionBreaks ?? []);
  // A caption-track entry with "tone" (e.g. "light" or "claude" while the backdrop is light) gives that tone to the words spoken in it; styles that know tones draw them in dark ink.
  const tones = (storyboard.captionTrack ?? []).filter(c => c.tone), toneAt = t => tones.find(c => t >= c.start && t < c.end)?.tone;
  // "label" ("Step 1") goes the same way to the words spoken in it; a style with room for a label draws it above them.
  const labels = (storyboard.captionTrack ?? []).filter(c => typeof c.label === 'string' && c.label.trim()), labelAt = t => labels.find(c => t >= c.start && t < c.end)?.label.trim();
  const marked = Object.keys(levels).length || breaks.size || tones.length || labels.length ? words.map((w, i) => ({...w, ...(levels[i] ? {emph: levels[i], solo: levels[i] >= 2} : {}), ...(breaks.has(i) || (i && (toneAt(w.start) !== toneAt(words[i - 1].start) || labelAt(w.start) !== labelAt(words[i - 1].start))) ? {breakBefore: true} : {}), ...(toneAt(w.start) ? {tone: toneAt(w.start)} : {}), ...(labelAt(w.start) ? {label: labelAt(w.start)} : {})})) : words;   // a phrase never mixes tones: it would carry dark ink onto the dark backdrop
  const sounds = soundCues(storyboard, duration);
  return {footage: true, duration, format, words: marked.filter(w => w.start < duration - .02), overlays, events, cuts, sounds, music: storyboard.music ?? null, voiceLufs: storyboard.voiceLufs, voiceEq: storyboard.voiceEq ?? null, voiceGains: storyboard.voiceGains ?? [], layouts: Boolean(storyboard.layouts) || raisedOverlays(storyboard).length > 0, track: faces?.track ?? null, estimated: 0};
}

// ---------- footage layouts: the clip as a card, in half the frame, picture-in-picture, or side by side ----------
// "layouts": [{"at": 3.2, "to": "card", "ramp": 0.3}, {"at": 5.5, "to": "full"}]   — each one holds until the next.
// All numbers are frame pixels (1080x1920). A layout is where the clip's window sits; the clip always fills
// its window (cropped, never stretched), and "face": [u, v] says where in the window the speaker's face should sit.

/** The named layouts. Any field can be overridden on a keyframe: x, y, width, height, rotate (degrees), slant (px the top edge leans to the right), radius, shadow (0..1), border (px), face, zoom, second. */
export const LAYOUT_PRESETS = {
  full: {x: 0, y: 0, width: 1080, height: 1920, rotate: 0, slant: 0, radius: 0, shadow: 0, border: 0, focus: 0, face: [.5, .45], zoom: 1},
  card: {x: 120, y: 190, width: 840, height: 1200, shadow: 1, focus: 1, face: [.5, .46]},
  top: {x: 0, y: 0, width: 1080, height: 960, focus: 1, face: [.5, .52]},
  bottom: {x: 0, y: 960, width: 1080, height: 960, focus: 1, face: [.5, .5]},
  pip: {x: 680, y: 1150, width: 330, height: 440, shadow: 1, focus: 1, face: [.5, .48]},
  window: {x: 200, y: 262, width: 680, height: 850, slant: 118, focus: 1, face: [.5, .46]},
  split: {x: 48, y: 480, width: 480, height: 800, shadow: 1, focus: 1, face: [.5, .46], second: {x: 552, y: 480, width: 480, height: 800, raw: true}},
};
const EASES = {glide: x => 1 - Math.pow(1 - x, 4), smooth: smoothstep, linear: x => x, back: x => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }};
const NUMS = ['x', 'y', 'width', 'height', 'rotate', 'slant', 'radius', 'shadow', 'border', 'focus', 'fx', 'fy', 'zoom'];
/** A keyframe as a full state: preset, then its own overrides. */
function layoutTarget(key) {
  const preset = LAYOUT_PRESETS[key.to ?? 'full'] ?? LAYOUT_PRESETS.full, m = {...LAYOUT_PRESETS.full, ...preset, ...key}, face = key.face ?? preset.face ?? LAYOUT_PRESETS.full.face;
  const state = {fx: face[0], fy: face[1]}; for (const k of NUMS) state[k] ??= m[k];
  const second = key.second === false ? null : key.second || preset.second ? {...preset.second, ...(key.second === true ? {} : key.second)} : null;
  state.second = second ? {x: second.x, y: second.y, width: second.width, height: second.height, rotate: second.rotate ?? 0, raw: second.raw !== false, k: 1} : null;
  state.backdrop = key.backdrop ?? null;
  return state;
}
const mixState = (a, b, q) => {
  const out = {backdrop: b.backdrop ?? a.backdrop}; for (const k of NUMS) out[k] = a[k] + (b[k] - a[k]) * q;
  const s = a.second ?? (b.second && {...b.second, k: 0}), e = b.second ?? (a.second && {...a.second, k: 0});
  out.second = s && e ? {x: s.x + (e.x - s.x) * q, y: s.y + (e.y - s.y) * q, width: s.width + (e.width - s.width) * q, height: s.height + (e.height - s.height) * q, rotate: s.rotate + (e.rotate - s.rotate) * q, raw: (b.second ?? a.second).raw, k: s.k + (e.k - s.k) * q} : null;
  if (out.second && out.second.k < .002) out.second = null;
  return out;
};
const prepared = new WeakMap();
function layoutKeys(storyboard) {
  if (prepared.has(storyboard)) return prepared.get(storyboard);
  const keys = [...(storyboard.layouts ?? [])].sort((a, b) => a.at - b.at).map(key => ({at: key.at, ramp: key.ramp ?? .3, ease: EASES[key.ease] ?? EASES.glide, target: layoutTarget(key)}));
  let from = layoutTarget({to: 'full'}), last = 'blur';
  keys.forEach((key, i) => {
    key.target.backdrop ??= last; last = key.target.backdrop;
    key.from = from;
    const next = keys[i + 1]; if (next) from = mixState(key.from, key.target, key.ramp > 0 ? key.ease(Math.min(1, (next.at - key.at) / key.ramp)) : 1);
  });
  prepared.set(storyboard, keys); return keys;
}
/** The layout state at time t: {x, y, width, height, rotate, radius, shadow, border, focus, fx, fy, zoom, second, backdrop, full}. */
function layoutAt(storyboard, t) {
  let state = layoutTarget({to: 'full'});
  for (const key of layoutKeys(storyboard)) { if (t < key.at - 1e-6) break; state = mixState(key.from, key.target, key.ramp > 0 ? key.ease(Math.min(1, (t - key.at) / key.ramp)) : 1); }
  state.full = !state.second && Math.abs(state.x) < .01 && Math.abs(state.y) < .01 && Math.abs(state.width - 1080) < .01 && Math.abs(state.height - 1920) < .01 && Math.abs(state.rotate) < .001;
  return state;
}
// "raise": true on an overlay that stands on a field of colour under the face (the modern theme's objects): the picture
// moves up as the field arrives and back down as it leaves, so the chin stays clear of the field. The top of the head
// never leaves the frame. The field's edge and its timing are the ones library/themes/modern/objects.js draws with.
export const FIELD = {left: 1172, right: 1032, arrive: .5, leave: .36, tail: .42};
const raisedOverlays = storyboard => (Array.isArray(storyboard.overlays) ? storyboard.overlays : []).filter(o => o?.raise === true && o.end > o.start);
const raises = new WeakMap();
/** How many pixels an overlay lifts the picture: one height for its whole time, from where the head stands meanwhile. */
function raiseOf(storyboard, overlay, track, format) {
  let known = raises.get(overlay); if (known && known.track === track && known.storyboard === storyboard) return known.px;
  const W = format.width, H = format.height, ks = H / 1920; let chin = 0, top = Infinity;
  for (let i = 0; i <= 8; i++) {
    const t = overlay.start + (overlay.end - overlay.start) * i / 8; if (track?.length && !faceSeen(track, t)) continue;
    const head = headOf(faceAt(track, t)), face = faceAt(track, t), {panes: [p], full} = panesAt(storyboard, track, t, format, false); if (!full) continue;
    const x = ((face.x + face.w / 2) * W * p.s + p.tx) / W, edge = (FIELD.left + (FIELD.right - FIELD.left) * x) * ks;
    chin = Math.max(chin, head.bottom * H * p.s + p.ty - (edge - 46 * ks)); top = Math.min(top, head.top * H * p.s + p.ty);
  }
  const px = Math.max(0, Math.min(chin, top - 24 * ks)); known = {track, storyboard, px: Number.isFinite(px) ? px : 0}; raises.set(overlay, known); return known.px;
}
/** How far the picture stands raised at time t, in frame pixels. */
export function raiseAt(storyboard, track, t, format = DEFAULT_FORMAT) {
  let px = 0;
  for (const o of raisedOverlays(storyboard)) {
    if (t < o.start || t >= o.end) continue;
    const a = Math.min(1, (t - o.start) / FIELD.arrive), b = Math.max(0, Math.min(1, (t - (o.end - FIELD.tail)) / FIELD.leave));
    px = Math.max(px, raiseOf(storyboard, o, track, format) * (a >= 1 ? 1 : 1 - 2 ** (-10 * a)) * (1 - b ** 3));
  }
  return px;
}
/**
 * The clip's windows ("panes") at time t, with the zoom folded in. Each: {x, y, width, height, rotate, radius, shadow, border, k, raw,
 * s, tx, ty (the clip inside its window: scale and offset, window pixels), m: [a, b, c, d, e, f] (clip pixel -> frame pixel, CSS matrix order)}.
 * Shared by the draft player and the combiner so both place the picture identically.
 */
export function panesAt(storyboard, track, t, format = DEFAULT_FORMAT, raised = true) {
  const state = layoutAt(storyboard, t), zoom = zoomAt(storyboard, track, t), face = faceAt(track, t), W = format.width, H = format.height;
  // The face in the footage, and where the zoom alone puts it.
  const at = {x: face.x + face.w / 2, y: face.y + face.h / 2}, shown = zoomed(zoom, at.x, at.y);
  const windowed = r => r.width < W - 1 || r.height < H - 1, head = headOf(face);
  const pane = (r, extra) => {
    const s0 = Math.max(r.width / W, r.height / H), wanted = s0 * zoom.scale * state.zoom;
    // In a window the head always stands whole, with the shoulders where they fit: a zoom goes no further than that.
    const s = windowed(r) ? Math.max(s0, Math.min(wanted, r.height * .94 / ((head.shoulders - head.top) * H))) : wanted, fcx = at.x * W, fcy = at.y * H;
    const nx = r.width / 2 + (shown.x - .5) * W * s0, ny = r.height / 2 + (shown.y - .5) * H * s0, px = nx + (state.fx * r.width - nx) * state.focus, py = ny + (state.fy * r.height - ny) * state.focus;
    const tx = Math.min(0, Math.max(r.width - W * s, px - fcx * s)), room = windowed(r) ? Math.max(0, Math.min(r.height * .06, (r.height - (head.bottom - head.top) * H * s) / 2)) - head.top * H * s : -Infinity;
    const lift = windowed(r) ? Math.min(Math.max(py - fcy * s, room), Math.max(room, r.height - head.shoulders * H * s)) : py - fcy * s, ty = Math.min(0, Math.max(r.height - H * s, lift));
    const a = (r.rotate ?? 0) * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), cx = r.x + r.width / 2, cy = r.y + r.height / 2, lx = tx - r.width / 2, ly = ty - r.height / 2;
    return {x: r.x, y: r.y, width: r.width, height: r.height, rotate: r.rotate ?? 0, s, tx, ty, m: [s * cos, s * sin, -s * sin, s * cos, cx + cos * lx - sin * ly, cy + sin * lx + cos * ly], ...extra};
  };
  const panes = [pane(state, {slant: state.slant, radius: state.radius, shadow: state.shadow, border: state.border, k: 1, raw: false})];
  if (state.second) panes.push(pane(state.second, {radius: state.radius, shadow: state.shadow, border: state.border, k: state.second.k, raw: state.second.raw}));
  const up = raised && state.full ? raiseAt(storyboard, track, t, format) : 0;
  if (up) { panes[0].ty -= up; panes[0].m[5] -= up; }
  return {panes, backdrop: state.backdrop ?? 'blur', full: state.full, zoom};
}
/**
 * What the combiner draws for the clip at time t: null where the clip simply fills the frame at its own size, otherwise
 * {backdrop, full, panes} with rounded numbers. A pane's scale "s" folds in the storyboard's zooms and the layout's own
 * "zoom", so a full-frame window that the layout zooms is drawn zoomed even when no storyboard zoom is running.
 */
export function windowsAt(storyboard, track, t, format = DEFAULT_FORMAT) {
  const {panes, backdrop, full} = panesAt(storyboard, track, t, format), round = n => Math.round(n * 1000) / 1000;
  if (full && panes[0].s <= 1.001 && panes[0].ty > -2) return null;
  return {backdrop, full, panes: panes.map(p => ({x: round(p.x), y: round(p.y), width: round(p.width), height: round(p.height), rotate: round(p.rotate), ...(p.slant ? {slant: round(p.slant)} : {}), radius: round(p.radius),
    shadow: round(p.shadow), border: round(p.border), k: round(p.k), raw: p.raw, m: p.m.map(v => Math.round(v * 1e5) / 1e5)}))};
}
/**
 * Motion blur for the camera: the clip's position at a few moments while the shutter is open (half a frame, 180 degrees),
 * for a frame in which a zoom or a layout move carries the picture more than a couple of pixels; null when it stands still.
 * pipeline/composite.py averages the picture over them, as a camera would. A hard punch or a hard layout switch (ramp 0) is
 * a cut, not a move, so it stays sharp. `at(t)` gives the state to hand over: a zoom, or the clip's windows.
 */
export function shutterStates(storyboard, track, t, format = DEFAULT_FORMAT, at = null) {
  const open = .5 / format.fps, from = t - open, e = 1e-6;
  if (from < 0) return null;
  const inside = x => x > from + e && x <= t + e;
  for (const z of storyboard.zooms ?? []) if ((inside(z.start) && (z.rampIn ?? z.ramp ?? .22) <= 0) || (inside(z.end) && (z.rampOut ?? z.ramp ?? .22) <= 0)) return null;
  for (const l of storyboard.layouts ?? []) if (inside(l.at) && (l.ramp ?? .3) <= 0) return null;
  // how far the four corners of the clip travel while the shutter is open
  const corners = time => panesAt(storyboard, track, time, format).panes.flatMap(({m: [a, b, c, d, x, y]}) => [[0, 0], [format.width, 0], [0, format.height], [format.width, format.height]].map(([u, v]) => [a * u + c * v + x, b * u + d * v + y]));
  const A = corners(from), B = corners(t), far = Math.max(...B.map((p, i) => A[i] ? Math.hypot(p[0] - A[i][0], p[1] - A[i][1]) : 0));
  if (far < 2) return null;
  const n = Math.max(3, Math.min(12, Math.ceil(far / 5)));
  return Array.from({length: n}, (_, i) => (at ?? (time => zoomAt(storyboard, track, time)))(from + open * i / (n - 1)));
}
/** The whole head and the shoulders, from the tracked face box (which runs from the forehead to the chin): 0..1 of the footage's height. */
export const headOf = face => ({top: Math.max(0, face.y - face.h * .32), bottom: Math.min(1, face.y + face.h * 1.03), shoulders: Math.min(1, face.y + face.h * 1.6)});
/** How much of the head the clip's window cuts off at time t, 0..1 of the head's height (0 where the clip fills the frame). */
export function headCut(storyboard, track, t, format = DEFAULT_FORMAT) {
  const head = headOf(faceAt(track, t)), {panes, full} = panesAt(storyboard, track, t, format), p = panes[0], H = format.height; if (full) return 0;
  const top = head.top * H * p.s + p.ty, bottom = head.bottom * H * p.s + p.ty; return (Math.max(0, -top) + Math.max(0, bottom - p.height)) / Math.max(1, bottom - top);
}
/** Where the face is in the finished frame at time t (0..1 of the frame), after zooms and layouts. */
export function faceInFrame(storyboard, track, t, format = DEFAULT_FORMAT) {
  const face = faceAt(track, t), {panes} = panesAt(storyboard, track, t, format), [a, b, c, d, e, f] = panes[0].m, W = format.width, H = format.height;
  const cx = (face.x + face.w / 2) * W, cy = (face.y + face.h / 2) * H, s = panes[0].s, w = face.w * s, h = face.h * s;
  return {x: (a * cx + c * cy + e) / W - w / 2, y: (b * cx + d * cy + f) / H - h / 2, w, h};
}
/**
 * The authored changes of a footage edit, in seconds: jump cuts (from the edit decision list), zoom changes, effects,
 * transitions, layout changes, graphics arriving and the cues inside them (items ticking, lines typing, cards landing).
 * Changes closer together than `merge` count once. This is what "changes per second" means everywhere it is shown.
 */
export function authoredEvents(storyboard, edl = null, merge = .15) {
  const D = storyboard.footage?.duration ?? 0, ts = [...(edl?.cuts ?? [])];
  for (const z of storyboard.zooms ?? []) ts.push(z.start); for (const e of storyboard.effects ?? []) ts.push(e.at);
  for (const t of storyboard.transitions ?? []) ts.push(t.at); for (const l of storyboard.layouts ?? []) ts.push(l.at);
  for (const o of storyboard.overlays ?? []) {
    if (/scrim/.test(o.piece)) continue;
    ts.push(o.start); const p = o.props ?? {};
    const list = v => Array.isArray(v) ? v : [];      // a prop of the same name can be a number in another piece (hud/data-stream rows: 11)
    const cues = [...list(p.times), ...list(p.lines).map(l => l?.at), ...list(p.items).map(i => i?.at), ...list(p.rows).map(i => i?.at), p.typeAt, p.sendAt, p.postAt, p.pressAt, p.cutAt, p.sortAt, p.bAt, p.swapAt, p.answerAt, p.winAt, p.wasAt, p.nowAt, p.tapAt, p.note?.at];
    for (const c of cues) if (typeof c === 'number') ts.push(o.start + c - (o.offset ?? 0));
  }
  const all = ts.filter(t => t >= 0 && t < D).sort((a, b) => a - b), out = [];
  for (const t of all) if (!out.length || t - out.at(-1) > merge) out.push(t);
  return out;
}
/** Whole-edit numbers a piece may show (always true of this very storyboard): passed to every overlay as props.project. */
export function projectStats(storyboard, edl = null) {
  const o = storyboard.overlays ?? [], events = authoredEvents(storyboard, edl), D = storyboard.footage?.duration ?? 0;
  return {duration: D, graphics: o.filter(x => !/scrim|backdrop/.test(x.piece)).length, effects: (storyboard.effects ?? []).length, transitions: (storyboard.transitions ?? []).length, zooms: (storyboard.zooms ?? []).length,
    layouts: (storyboard.layouts ?? []).length, sounds: (storyboard.sounds ?? []).length,
    changes: events.length, pace: Array.from({length: Math.ceil(D)}, (_, i) => events.filter(t => t >= i && t < i + 1).length),      // authored changes in each second of the clip
    edl: edl ? {before: edl.duration?.before, after: edl.duration?.after, cuts: (edl.cuts ?? []).length, segments: (edl.segments ?? []).map(s => ({in: s.in, out: s.out, at: s.at, length: s.length})), pauses: (edl.pauses ?? []).map(p => ({from: p.from, to: p.to}))} : null};
}

/** A file inside the project, as a storyboard or a data file names it: "footage.mp4", "edit/clean.mp4". Plain steps down from the project's folder, nothing else. */
export const isProjectFile = path => typeof path === 'string' && path.length <= 300 && !/[\\\u0000-\u001f]/.test(path) && path.split('/').every(step => step && !/^[.-]/.test(step));

/** A piece that plays the user's own video inside a drawn scene (library/_shared/common/moments). */
export const isMoment = overlay => typeof overlay?.piece === 'string' && overlay.piece.startsWith('moments/');
/** What a moment needs from its storyboard entry, as sentences. It is the whole picture for a few seconds, words included. */
function momentProblems(o, name, storyboard) {
  const out = [], length = o.end - o.start, hidden = (Array.isArray(storyboard.captionTrack) ? storyboard.captionTrack : []).some(c => c?.hide && c.start <= o.start + .25 && c.end >= o.end - .25);
  if (o.cutaway !== true || o.region || o.behind || o.raise) out.push(`${name}: a moment is the whole picture: give it "cutaway": true, and no "region", "behind" or "raise".`);
  // Windows of App screens that follow one another on a cut ("joined") do not arrive and leave each time: one may be short, or stand long.
  const joined = o.theme === 'ui/apps' && Array.isArray(o.props?.joined);
  if (joined ? length < .8 || length > 20 : length < 2.4 || length > 8) out.push(joined ? `${name}: a joined app screen runs 0.8 to 20 seconds, this one ${+length.toFixed(2)} s.` : `${name}: a moment runs 2.4 to 8 seconds (4 is its own pace), this one ${+length.toFixed(2)} s.`);
  if (storyboard.captions && !hidden && !(joined && storyboard.captionsOnGraphics === true)) out.push(`${name}: a moment has words of its own, and the captions would lie over them. Add {"start": ${o.start}, "end": ${o.end}, "hide": true} to "captionTrack".`);
  const other = (Array.isArray(storyboard.overlays) ? storyboard.overlays : []).find(p => isObject(p) && p !== o && isMoment(p) && p.start < o.end && o.start < p.end);
  if (other) out.push(`${name}: another moment ("${other.piece}") plays at the same time. Give each its own stretch.`);
  return out;
}

/** How many pictures of the user's these overlays of `posteahora-launch` need; without them they draw samples, which are for the library's pages only. */
export const OWN_PICTURES = {'overlays/examples': 4, 'overlays/before-after': 2};
function pictureProblems(o, name) {
  const wanted = Object.hasOwn(OWN_PICTURES, o.piece) ? OWN_PICTURES[o.piece] : 0, images = Array.isArray(o.props?.images) ? o.props.images : [], own = images.filter(src => typeof src === 'string' && /^\/projects\/|^https:\/\//.test(src)).length;
  return own >= wanted ? [] : [`${name}: give it "images", ${wanted} pictures of the user's own (${own} given), each by its address from the root ("/projects/<name>/img/before.jpg"); without them the library's samples would show. No such pictures? Ask the user for them, or choose another piece.`];
}

/**
 * The figures and the words of the video itself that each piece of `posteahora-launch` shows, by prop: one list for every look, or a list per look with the rest under `any`.
 * The library shows these pieces with samples, which must never be told to somebody's viewers as true.
 */
export const OWN_FIGURES = {
  'd3/rise': {talk: ['names', 'values'], any: ['labels', 'values']}, 'd3/versus': ['values', 'amounts', 'labels'], 'd3/shares': ['labels', 'values'],
  'd3/funnel': {cutout: ['values', 'share'], any: ['values', 'labels']}, 'd3/best-time': {cutout: ['best', 'from', 'to'], any: ['days', 'hours', 'grid', 'best']},
  'overlays/growth': {talk: ['to'], bolt: ['to'], any: ['gain']}, 'overlays/time-saved': ['before', 'after'], 'overlays/price': ['before', 'after'],
  'three/many-reels': {talk: ['asks'], ui: [], any: ['title']}, 'three/every-network': {ui: ['nets'], cutout: ['days', 'week'], any: ['nets', 'title']}, 'three/round-speaker': {bolt: ['title'], cutout: ['title'], any: []},
  'moments/one-ask': ['ask', 'title', 'lines'], 'moments/three-asks': ['asks', 'title', 'lines'],
  'moments/look-pick': {talk: ['names', 'say', 'lines'], ui: ['names', 'button', 'lines'], cutout: ['names', 'note', 'lines'], any: ['names', 'lines']},
  'moments/plan-yes': {talk: ['parts', 'at', 'titles', 'plan', 'yes', 'title', 'lines'], any: ['parts', 'at', 'titles', 'ask', 'approved', 'title', 'lines']},
};
function figureProblems(o, name, variant) {
  const all = Object.hasOwn(OWN_FIGURES, o.piece) ? OWN_FIGURES[o.piece] : [], wanted = Array.isArray(all) ? all : (Object.hasOwn(all, variant) ? all[variant] : all.any), props = isObject(o.props) ? o.props : {};
  const missing = wanted.filter(prop => props[prop] === undefined || props[prop] === '' || (Array.isArray(props[prop]) && !props[prop].some(v => v !== '')));
  return missing.length ? [`${name}: write ${missing.map(prop => `"${prop}"`).join(', ')} in its props, as the person says it; without that the library's samples would show as if they were true.`] : [];
}

/**
 * What each 3D scene (of `modern`, and the last four of `posteahora-launch`) shows of the user's: a prop with a picture ("image"), the "src" of every entry of "items", or, with a
 * list, any one of its props. The library shows these scenes with drawn samples, which must never end up in somebody's video.
 */
export const OWN_THINGS = {
  ...Object.fromEntries(['reel-ring', 'case-deck', 'photo-slats', 'gallery-walk', 'video-wall', 'three-reels', 'podium', 'steps-cube', 'screen-behind', 'windows-around', 'photos-around', 'clients-globe'].map(id => [`three/${id}`, ['items']])),
  ...Object.fromEntries(['phone', 'laptop', 'app-layers', 'shopfront', 'neighbourhood', 'billboard'].map(id => [`three/${id}`, ['image']])),
  'three/product-box': ['image', 'front'], 'three/book': ['image', 'cover'], 'three/floor-plan': ['walls'],
  ...Object.fromEntries(['many-reels', 'from-chat', 'every-network', 'round-speaker'].map(id => [`three/${id}`, ['items']])),
};
function sampleProblems(o, name) {
  const wanted = Object.hasOwn(OWN_THINGS, o.piece) ? OWN_THINGS[o.piece] : null, props = isObject(o.props) ? o.props : {}, own = src => typeof src === 'string' && src !== '' && !src.startsWith('/library/_shared/sample/');
  if (!wanted) return [];
  if (wanted[0] === 'walls') return Array.isArray(props.walls) && props.walls.length ? [] : [`${name}: without "walls" it draws a made-up flat. Give the walls of the user's own plan as [x1, y1, x2, y2] in metres, or show a photo of the place instead.`];
  if (wanted[0] === 'items') {
    const items = Array.isArray(props.items) ? props.items : [], bare = items.findIndex(item => !own(item?.src));
    return items.length && bare < 0 ? [] : [`${name}: ${items.length ? `entry ${bare + 1} of "items" has no picture` : 'it has no "items"'}. Give every entry a "src": a photo, a screenshot or a clip of the user's own. Too few of them? Choose another piece.`];
  }
  return wanted.some(key => own(props[key])) ? [] : [`${name}: give it the user's own picture in ${wanted.map(key => `"${key}"`).join(' or ')}; without one the library's sample would show. No such picture? Ask the user for it, or choose another piece.`];
}

/**
 * What a piece's catalog entry asks for: `variant`, the look of the theme it is drawn for, and `images`, the least number of the user's own
 * pictures it shows. Without them the library's samples would stand in somebody's video. `needs` of a library: piece → {variant, images}.
 * A `variant` of null: the piece is borrowed from another theme, whose looks this video does not wear.
 */
function needProblems(piece, props, name, library, variant) {
  const {variant: look, images = 0} = library?.needs?.get(piece) ?? {}, out = [], looks = library?.looks ?? [], worn = looks.includes(variant) ? variant : looks[0];
  if (look && worn && look !== worn && variant !== null) out.push(`${name}: it is drawn for the look "${look}" and this video wears "${worn}". Choose a piece marked "${worn}" (or with no mark, which goes with every look), or give the whole video "variant": "${look}".`);
  const given = isObject(props) && Array.isArray(props.images) ? props.images : [], own = given.filter(src => typeof src === 'string' && src.startsWith('/projects/')).length;
  if (own < images) out.push(`${name}: give it "images", ${images === 1 ? 'a picture' : `${images} pictures`} of the user's own (${own} given), each by its address from the root ("/projects/<name>/img/before.jpg"); without that the library's samples would show. No such pictures? Ask the user for them, or choose another piece.`);
  return out;
}

/** `library` = the storyboard theme's {pieces, captions, effects, transitions}; `libraryOf(theme)` reads another theme's, for overlays, effects and transitions that name their own ("theme": "neon-coast"); `sfx` = Set of sound names. */
export function checkFootageStoryboard(storyboard, library, libraryOf = () => library, sfx = null) {
  const problems = eventSoundProblems(storyboard, sfx), duration = storyboard.footage?.duration;
  if (!storyboard.footage?.file || !(duration > 0)) return ['"footage" needs "file" and "duration". Start footage projects with: npm run footage <project> <video>'];
  if (!isProjectFile(storyboard.footage.file)) problems.push('"footage": "file" is a file in the project\'s own folder, e.g. "footage.mp4".');
  const lib = (item, label) => { if (!item.theme) return library; try { return libraryOf(item.theme); } catch (error) { problems.push(`${label}: ${error.message.split('\n')[0]}`); return null; } };
  if (storyboard.captions && !library.captions.has(storyboard.captions)) problems.push(`Unknown caption style "${storyboard.captions}". Options: ${[...library.captions].join(', ')}.`);
  // Each list: a list that is not a list, or an entry that is not an object, is one problem and the rest is still checked.
  const entries = (key, label, entry) => entriesOf(storyboard[key], problems, `"${key}"`, i => `${label} ${i + 1}`, entry);
  entries('overlays', 'Overlay', ENTRY.overlay).forEach(([o, i]) => {
    const name = `Overlay ${i + 1} (${o.piece})`, from = lib(o, name);
    if (from && !from.pieces.has(o.piece)) problems.push(`${name}: not in the ${o.theme ?? 'storyboard'} theme. Pieces: ${[...from.pieces].join(', ')}.`);
    if (!(o.start >= 0 && o.end > o.start)) problems.push(`${name}: needs "start" and a later "end", in seconds.`);
    if (o.start >= duration) problems.push(`${name}: starts after the footage ends (${duration}s).`);
    if (isMoment(o) && o.end > o.start) problems.push(...momentProblems(o, name, storyboard));
    if ((o.theme ?? storyboard.theme) === 'modern') problems.push(...sampleProblems(o, name));
    if ((o.theme ?? storyboard.theme) === 'posteahora-launch') problems.push(...sampleProblems(o, name), ...pictureProblems(o, name), ...figureProblems(o, name, typeof storyboard.variant === 'string' ? storyboard.variant : 'talk'));
    problems.push(...needProblems(o.piece, o.props, name, from, o.theme && o.theme !== storyboard.theme ? null : storyboard.variant ?? undefined));
    // "behind": true = under the clip's windows (layouts); "person" = over the clip but behind the person (cut out per frame when the video is made)
    // "around" = the far half behind the person, the near half in front (pieces that wrap round the speaker)
    if (o.behind !== undefined && ![true, false, 'person', 'around'].includes(o.behind)) problems.push(`${name}: "behind" is true (under the clip's windows), "person" (behind the person) or "around" (round the person: the far half behind, the near half in front), got ${JSON.stringify(o.behind)}.`);
    // "raise": true = the picture moves up while the overlay stands, so a field of colour under the face stays off the chin
    if (o.raise !== undefined && typeof o.raise !== 'boolean') problems.push(`${name}: "raise" is true (the picture moves up so the chin clears the overlay's field of colour) or false, got ${JSON.stringify(o.raise)}.`);
    // "exit": "slice" or {"type": "slice", "at": seconds into the overlay, "angle": degrees, "y": 0..1 down the overlay's box}
    if (o.exit !== undefined) {
      const x = o.exit === 'slice' ? {type: 'slice'} : o.exit;
      if (x?.type !== 'slice' || typeof x !== 'object') problems.push(`${name}: "exit" is "slice" or {"type": "slice", "at": <seconds into the overlay>, "angle": <degrees>}, got ${JSON.stringify(o.exit)}.`);
      else {
        const unknown = Object.keys(x).filter(k => !['type', 'at', 'angle', 'y'].includes(k));
        if (unknown.length) problems.push(`${name}: "exit" does not take ${unknown.map(k => `"${k}"`).join(', ')} (it takes "type", "at", "angle", "y").`);
        if (x.at !== undefined && !(typeof x.at === 'number' && x.at >= 0 && x.at < o.end - o.start)) problems.push(`${name}: "exit" "at" is seconds into the overlay, from 0 to under its length (${+(o.end - o.start).toFixed(2)}s), got ${JSON.stringify(x.at)}.`);
        if (x.angle !== undefined && !(typeof x.angle === 'number' && Math.abs(x.angle) <= 80)) problems.push(`${name}: "exit" "angle" is the cut line's tilt in degrees, between -80 and 80, got ${JSON.stringify(x.angle)}.`);
        if (x.y !== undefined && !(typeof x.y === 'number' && x.y >= 0 && x.y <= 1)) problems.push(`${name}: "exit" "y" is where the cut line crosses the overlay's middle, 0 (top) to 1 (bottom), got ${JSON.stringify(x.y)}.`);
      }
    }
  });
  for (const e of [...entries('effects', 'Effect', ENTRY.effect).map(([e]) => e), ...(storyboard.footage.look ? [storyboard.footage.look] : [])]) { problems.push(...optionProblems(e.props, `Effect "${e.name}"`, 'props')); const from = lib(e, `Effect "${e.name}"`); if (from && !from.effects.has(e.name)) problems.push(`Effect "${e.name}" is not in the ${e.theme ?? 'storyboard'} theme. Options: ${[...from.effects].join(', ')}.`); if (e.where !== undefined && !EFFECT_PLACES.includes(e.where)) problems.push(`Effect "${e.name}" at ${e.at}s: "where" must be one of ${EFFECT_PLACES.join(', ')} (got "${e.where}").`); }
  entries('transitions', 'Transition', ENTRY.transition).forEach(([t, i]) => {
    const from = lib(t, `Transition ${i + 1}`); if (from) problems.push(...checkTransition(t, `Transition ${i + 1}`, from));
    if (!(t.at > 0 && t.at < duration)) problems.push(`Transition ${i + 1}: needs "at", the cut it sits on, in seconds inside the footage (${duration}s).`);
  });
  for (const [z] of entries('zooms', 'Zoom', ENTRY.zoom)) if (!(z.end > z.start && z.scale >= 1 && z.scale <= 2)) problems.push('Each zoom needs start < end and a scale between 1 and 2.');
  entries('layouts', 'Layout', ENTRY.layout).forEach(([k, i]) => {
    const name = `Layout ${i + 1}`;
    if (!(k.at >= 0 && k.at < duration)) problems.push(`${name}: needs "at", in seconds inside the footage.`);
    if (k.to != null && !LAYOUT_PRESETS[k.to]) problems.push(`${name}: unknown layout "${k.to}". Options: ${Object.keys(LAYOUT_PRESETS).join(', ')}.`);
    if (k.ease && !EASES[k.ease]) problems.push(`${name}: unknown ease "${k.ease}". Options: ${Object.keys(EASES).join(', ')}.`);
    if (k.backdrop && k.backdrop !== 'blur' && !/^#[0-9a-fA-F]{6}$/.test(k.backdrop)) problems.push(`${name}: "backdrop" is "blur" or a "#rrggbb" colour.`);
    const t = layoutTarget(k); for (const r of [t, t.second].filter(Boolean)) if (!(r.width >= 40 && r.height >= 40)) problems.push(`${name}: the window needs a width and height of at least 40.`);
  });
  entries('captionTrack', 'Caption track', ENTRY.caption).forEach(([c, i]) => {
    const name = `Caption track ${i + 1}`, from = lib(c, name);
    if (!(c.start >= 0 && c.end > c.start)) problems.push(`${name}: needs "start" and a later "end".`);
    if (c.style && from && !from.captions.has(c.style)) problems.push(`${name}: unknown caption style "${c.style}". Options: ${[...from.captions].join(', ')}.`);
    if (c.label !== undefined && !(typeof c.label === 'string' && c.label.trim() && c.label.length <= 24)) problems.push(`${name}: "label" is a short text for a caption style with a label, such as "Step 1": at most 24 characters.`);
  });
  entries('sounds', 'Sound', ENTRY.sound).forEach(([s, i]) => {
    if (sfx && !sfx.has(s.name)) problems.push(`Sound ${i + 1}: "${s.name}" is not in library/_shared/sfx. Options: ${[...sfx].join(', ')}.`);
    if (!(s.at >= 0 && s.at < duration)) problems.push(`Sound ${i + 1} (${s.name}): needs "at", in seconds inside the footage.`);
    if (s.gain != null && !(s.gain <= 0 && s.gain >= -60)) problems.push(`Sound ${i + 1} (${s.name}): "gain" is in dB, between -60 and 0.`);
  });
  return problems;
}

import { builtinCatalog, indexCatalog, resolveCustomTheme } from '@contentskills/library';
import { describe, expect, it } from 'vitest';
import { checkProject, type CheckInput, type Storyboard } from '../src';
import faceless from './fixtures/faceless-ai-voice.storyboard.json' with { type: 'json' };
import talkingHead from './fixtures/talking-head.storyboard.json' with { type: 'json' };

const catalog = indexCatalog(builtinCatalog);
const base = {
  themes: (slug: string) => catalog.get(slug),
  shared: catalog.get('shared')!,
  safeZone: builtinCatalog.safeZone,
};
const check = (storyboard: Storyboard, more: Partial<CheckInput> = {}) => checkProject({ ...base, storyboard, ...more });
const copy = <T>(value: T): T => structuredClone(value);

describe('the real example storyboards', () => {
  it('passes the faceless example and prints its running order', () => {
    const result = check(faceless);
    expect(result.problems).toEqual([]);
    expect(result.summary).toContain(`"${faceless.title}" · ${faceless.shots.length} shots`);
    expect(result.summary).toContain('Storyboard is valid.');
    expect(result.summary).toContain('Sections:');
  });

  it('passes the talking-head example, which is marked as built on its cut', () => {
    const result = check(talkingHead, { edl: { duration: { after: 36.167 } }, faces: { duration: 36.167 } });
    expect(result.problems).toEqual([]);
    expect(result.summary).toContain('footage, 36.167s');
  });
});

describe('what the checker catches', () => {
  it('suggests the close spelling of a mistyped candidate field, and none for an unrelated one', () => {
    const broken = copy(faceless) as Storyboard;
    const shot = broken.shots[0];
    Object.assign(shot.candidates[0], { overlays: [], efects: {}, unrelated: true });
    const label = `Shot "${shot.id}", candidate 1`;
    const fields = 'A candidate has "visual", "overlay", "background", "effect", "status".';
    expect(check(broken).problems).toEqual([
      `${label}: "overlays" is not a candidate field, so it would not be drawn. Did you mean "overlay"? ${fields}`,
      `${label}: "efects" is not a candidate field, so it would not be drawn. Did you mean "effect"? ${fields}`,
      `${label}: "unrelated" is not a candidate field, so it would not be drawn. ${fields}`,
    ]);
  });

  it('names a piece, sound or theme that does not exist', () => {
    const broken = copy(faceless) as Storyboard;
    broken.shots[1].candidates[0].background.piece = 'scenes/does-not-exist';
    broken.shots[1].sounds = [{ name: 'kazoo', at: 0 }];
    const { problems } = check(broken);
    expect(problems.some((problem) => problem.includes('scenes/does-not-exist'))).toBe(true);
    expect(problems.some((problem) => problem.includes('"kazoo" is not in'))).toBe(true);

    expect(check({ ...faceless, theme: 'nope' }).problems).toEqual(['No such theme "nope". List the themes to see which exist.']);
  });

  it('names a look the theme does not have, and captions or transitions made for another look', () => {
    const video = (more: object) => ({ ...copy(talkingHead), theme: 'posteahora-launch', captions: 'replies', ...more }) as unknown as Storyboard;
    const about = (more: object) => check(video(more)).problems.filter((problem) => /\blook\b(?!-)/.test(problem)).join('\n');
    expect(about({})).toBe('');
    expect(about({ variant: 'bolt', captions: 'joint' })).toBe('');
    expect(about({ variant: 'neon' })).toContain('"neon" does not exist in posteahora-launch. Write "variant" as one of: talk, bolt, ui, cutout');
    expect(about({ variant: { toString: null } })).toContain('"variant" is the id of a look');
    expect(about({ variant: 'bolt' })).toContain('captions "replies" belong to the look "talk" of posteahora-launch, and this video wears "bolt"');
    const opened = [{ name: 'bubble_open', at: 7.8, seconds: 0.6 }];
    expect(about({ transitions: opened })).toBe('');
    expect(about({ variant: 'bolt', captions: 'joint', transitions: opened })).toContain('"bubble_open" belongs to the look "talk" of posteahora-launch, and this video wears "bolt". Use "bolt_crack" instead');
    expect(about({ theme: 'modern', variant: 'bolt' })).toContain('Remove "variant"');
  });

  it('keeps a video to the pieces of its look, with its own pictures', () => {
    const video = (overlays: object[], more: object = {}) => ({ ...copy(talkingHead), theme: 'nordic', captions: 'line-grows', overlays, ...more }) as unknown as Storyboard;
    const about = (piece: string, props: object, more?: object) => check(video([{ piece, start: 0, end: 3, props }], more)).problems.filter((problem) => problem.includes(piece)).join('\n');
    expect(about('overlays/new-price', {}, { variant: 'line' })).toContain('it is drawn for the look "window" and this video wears "line"');
    expect(about('overlays/new-price', {}, { variant: 'window', captions: 'labels' })).not.toContain('look "window"');
    expect(about('overlays/product', {}, { variant: 'window', captions: 'labels' })).toContain('picture');
  });

  it('names a candidate field it does not know instead of dropping it', () => {
    const broken = copy(faceless) as Storyboard;
    broken.shots[0].candidates[0].overlays = [{ piece: 'scenes/backdrop' }];
    broken.shots[1].candidates[0].caption = 'x';
    const { problems } = check(broken);
    expect(problems.some((problem) => problem.includes('"overlays" is not a candidate field') && problem.includes('Did you mean "overlay"?'))).toBe(true);
    expect(problems.some((problem) => problem.includes('"caption" is not a candidate field') && !problem.includes('Did you mean'))).toBe(true);
  });

  it('names a candidate or a shot that is not an object, and still checks the rest', () => {
    const first = `Shot "${faceless.shots[0]!.id}"`;
    const isCandidate = 'A candidate is an object with "visual", "overlay", "background", "effect", "status".';
    const withCandidate = (value: unknown) => {
      const broken = copy(faceless) as Storyboard;
      broken.shots[0].candidates[0] = value;
      return check(broken).problems;
    };
    expect(withCandidate(null)).toEqual([`${first}, candidate 1: is null, not a candidate. ${isCandidate}`]);
    expect(withCandidate('scenes/backdrop')).toEqual([`${first}, candidate 1: is the text "scenes/backdrop", not a candidate. ${isCandidate}`]);
    expect(withCandidate(5)).toEqual([`${first}, candidate 1: is the number 5, not a candidate. ${isCandidate}`]);
    expect(withCandidate([])).toEqual([`${first}, candidate 1: is a list, not a candidate. ${isCandidate}`]);

    // One malformed entry is one problem, and the mistakes after it are still found.
    const several = copy(faceless) as Storyboard;
    several.shots[0].candidates[0] = null;
    several.shots[1].candidates[0].background.piece = 'scenes/does-not-exist';
    several.shots[2].candidates.push(null);
    expect(check(several).problems).toEqual([
      `${first}, candidate 1: is null, not a candidate. ${isCandidate}`,
      `Shot "${faceless.shots[1]!.id}", candidate 1: background piece "scenes/does-not-exist" is not in the storyboard theme.`,
      `Shot "${faceless.shots[2]!.id}", candidate 2: is null, not a candidate. ${isCandidate}`,
    ]);

    // "candidates" that is not a list at all.
    for (const value of [null, {}, 'scenes/backdrop']) {
      const broken = copy(faceless) as Storyboard;
      broken.shots[0].candidates = value;
      expect(check(broken).problems).toEqual([`${first}: needs "candidates", a list of one or more pieces to try for this line.`]);
    }

    // A shot that is not a shot.
    for (const [value, what] of [[null, 'null'], ['hook', 'the text "hook"'], [[], 'a list']] as const) {
      const broken = copy(faceless) as Storyboard;
      broken.shots[0] = value;
      expect(check(broken).problems).toEqual([`Shot 1: is ${what}, not a shot. A shot is an object with "id", "narration" (or "duration") and "candidates".`]);
    }
  });

  it('names an entry of any other list that is not an object, and a list that is not a list', () => {
    const hook = `Shot "${faceless.shots[0]!.id}"`;
    const isSound = 'A sound is an object with "name" and "at" (seconds).';
    const shotStory = (change: (story: Storyboard) => void) => {
      const story = copy(faceless) as Storyboard;
      change(story);
      return check(story).problems;
    };
    expect(shotStory((s) => (s.shots[0].sounds[0] = null))).toEqual([`${hook}: sound 1: is null, not a sound. ${isSound}`]);
    expect(shotStory((s) => (s.shots[0].sounds[1] = 'whoosh'))).toEqual([`${hook}: sound 2: is the text "whoosh", not a sound. ${isSound}`]);
    expect(shotStory((s) => (s.shots[0].sounds = 'whoosh'))).toEqual([`${hook}: "sounds" is the text "whoosh", not a list of sounds. ${isSound}`]);
    expect(shotStory((s) => (s.sounds = [null]))).toEqual([`sound 1: is null, not a sound. ${isSound}`]);
    expect(shotStory((s) => (s.sounds = {}))).toEqual([`"sounds" is an object, not a list of sounds. ${isSound}`]);
    expect(shotStory((s) => (s.shots[0].camera.kicks = [5]))).toEqual([`${hook}: camera kick 1: is the number 5, not a camera kick. A camera kick is an object with "at" (seconds into the shot).`]);
    expect(shotStory((s) => (s.overlays = [null]))).toEqual(['Overlay 1: is null, not an overlay. An overlay is an object with "piece", "start" and "end" (seconds).']);

    const footage = (change: (story: Storyboard) => void) => {
      const story = copy(talkingHead) as Storyboard;
      story.footage.uncut = true;
      change(story);
      return check(story).problems;
    };
    const isOverlay = 'An overlay is an object with "piece", "start" and "end" (seconds).';
    expect(footage((s) => (s.footage.file = '../other/footage.mp4'))).toEqual(['"footage": "file" is a file in the project\'s own folder, e.g. "footage.mp4".']);
    expect(footage((s) => (s.overlays[0] = null))).toEqual([`Overlay 1: is null, not an overlay. ${isOverlay}`]);
    expect(footage((s) => (s.overlays[2] = 'overlays/terminal'))).toEqual([`Overlay 3: is the text "overlays/terminal", not an overlay. ${isOverlay}`]);
    expect(footage((s) => (s.overlays = {}))).toEqual([`"overlays" is an object, not a list of overlays. ${isOverlay}`]);
    expect(footage((s) => (s.layouts = [null]))).toEqual(['Layout 1: is null, not a layout. A layout is an object with "at" (seconds) and "to", the layout it moves to.']);
    expect(footage((s) => (s.effects[0] = []))).toEqual(['Effect 1: is a list, not an effect. An effect is an object with "name" and "at" (seconds).']);
    expect(footage((s) => (s.transitions = [null]))).toEqual(['Transition 1: is null, not a transition. A transition is an object with "name" and "at" (seconds).']);
    expect(footage((s) => (s.zooms = 'abc'))).toEqual(['"zooms" is the text "abc", not a list of zooms. A zoom is an object with "start", "end" (seconds) and "scale".']);
    expect(footage((s) => (s.captionTrack[0] = null))).toEqual(['Caption track 1: is null, not a caption track entry. A caption track entry is an object with "start", "end" (seconds) and "style".']);
    expect(footage((s) => (s.sounds[0] = null))).toEqual([`Sound 1: is null, not a sound. ${isSound}`]);

    // One malformed entry is one problem, and the mistakes after it are still found.
    const several = footage((s) => {
      s.overlays[0] = null;
      s.overlays[1].piece = 'overlays/does-not-exist';
      s.layouts.push(null);
      s.sounds[1].name = 'kazoo';
    });
    expect(several[0]).toBe(`Overlay 1: is null, not an overlay. ${isOverlay}`);
    expect(several[1]).toMatch(/^Overlay 2 \(overlays\/does-not-exist\): not in the storyboard theme\./);
    expect(several[2]).toBe(`Layout ${talkingHead.layouts.length + 1}: is null, not a layout. A layout is an object with "at" (seconds) and "to", the layout it moves to.`);
    expect(several[3]).toMatch(/^Sound 2: "kazoo" is not in library\/_shared\/sfx\./);
    expect(several).toHaveLength(4);
  });

  it('names a slot of a candidate that holds something other than a piece', () => {
    const label = `Shot "${faceless.shots[0]!.id}", candidate 1`;
    const withSlot = (slot: string, value: unknown, shot = 0) => {
      const broken = copy(faceless) as Storyboard;
      broken.shots[shot].candidates[0][slot] = value;
      return check(broken).problems;
    };
    // A piece id on its own beside a valid background would pass and draw nothing.
    expect(withSlot('visual', 'scenes/backdrop')).toEqual([
      `${label}: "visual" is the text "scenes/backdrop", not a piece, so nothing would be drawn there. A "visual" is an object with a "piece" id from the library: {"piece": "scenes/backdrop"}.`,
    ]);
    expect(withSlot('visual', 5)).toEqual([`${label}: "visual" is the number 5, not a piece, so nothing would be drawn there. A "visual" is an object with a "piece" id from the library: {"piece": "…"}.`]);
    expect(withSlot('visual', null)).toEqual([]); // null is an empty slot
    // A background that is a text is named once, not also as a shot with no visual.
    expect(withSlot('background', 'scenes/backdrop', 1)).toEqual([
      `Shot "${faceless.shots[1]!.id}", candidate 1: "background" is the text "scenes/backdrop", not a piece, so nothing would be drawn there. A "background" is an object with a "piece" id from the library: {"piece": "scenes/backdrop"}.`,
    ]);
    expect(withSlot('overlay', 'scenes/backdrop')).toEqual([
      `${label}: "overlay" is the text "scenes/backdrop", not a piece, so nothing would be drawn there. An "overlay" (or each entry of a list of them) is an object with a "piece" id from the library: {"piece": "scenes/backdrop"}.`,
    ]);
    expect(withSlot('overlay', [null, { piece: 'scenes/does-not-exist' }])).toEqual([
      `${label}: overlay 1 is null, not a piece, so nothing would be drawn there. Each entry of "overlay" is an object with a "piece" id from the library: {"piece": "…"}.`,
      `${label}: overlay piece "scenes/does-not-exist" is not in the storyboard theme.`,
    ]);
    expect(withSlot('effect', 'zoom')).toEqual([`${label}: "effect" is the text "zoom", not an effect. An "effect" is an object with "name" (and "amount", "where"): {"name": "zoom"}.`]);

    const transition = copy(faceless) as Storyboard;
    transition.shots[1].transition = 'fade';
    expect(check(transition).problems).toEqual([
      `Shot "${faceless.shots[1]!.id}": "transition" is the text "fade", not a transition. A shot's "transition" is an object with "name" (and "seconds"): {"name": "fade"}.`,
    ]);
  });

  it('names a plan beat or moment that is not an object, and still checks the other beats', () => {
    const story = { ...copy(faceless), plan: 'plan.json' } as Storyboard;
    const isBeat = 'A beat is an object with "said" and "kind" (and "idea", "visual" and "piece" unless its "kind" is "talk").';
    expect(check(story, { plan: { beats: [null] } }).problems).toEqual([`Plan beat 1: is null, not a beat. ${isBeat}`]);
    expect(check(story, { plan: { beats: 'x' as any } }).problems).toEqual([`"beats" in the plan is the text "x", not a list of beats. ${isBeat}`]);

    const { problems } = check(story, { plan: { beats: [{ at: 0, said: 'hi', kind: 'talk', moments: [null] }, 'a beat', { at: 1, said: 'next', kind: 'text' }] } });
    expect(problems).toEqual([
      `Plan beat 2: is the text "a beat", not a beat. ${isBeat}`,
      'Plan beat 3 ("next"): needs "idea".',
      'Plan beat 3 ("next"): needs "visual".',
      'Plan beat 3 ("next"): no "piece" yet. Use a piece from the "minimal" theme that shows "…".',
      'Plan beat 1: moment 1: is null, not a moment. A moment is an object with "at" (seconds) and "what" lands then.',
    ]);
    expect(check(story, { plan: { beats: [{ at: 0, said: 'hi', kind: 'talk', sound: 'riser' }] } }).problems).toEqual([
      'Plan beat 1 ("hi"): "sound" needs "cue" (a sound from the shared sfx, or null) and "why".',
    ]);
  });

  it('refuses a raw take that was never cut, unless it says it is uncut', () => {
    expect(check(talkingHead).problems[0]).toContain('The footage was never cut');
    const uncut = copy(talkingHead) as Storyboard;
    uncut.footage.uncut = true;
    expect(check(uncut).problems).toEqual([]);
  });

  it('keeps footage overlays out of the apps’ top bar', () => {
    const story = copy(talkingHead) as Storyboard;
    story.footage.uncut = true;
    story.overlays[0].region = { x: 100, y: 40, width: 600, height: 300 };
    delete story.overlays[0].cutaway;
    delete story.overlays[0].behind;
    expect(check(story).problems.some((problem) => problem.includes("under the app's top bar"))).toBe(true);
  });

  it('holds a plan to completeness and variety', () => {
    const story = { ...copy(faceless), plan: 'plan.json' } as Storyboard;
    delete story.visuals; // the example is text-led on purpose, which waives variety
    expect(check(story).problems[0]).toContain('asks for a visual plan');

    const beats = Array.from({ length: 6 }, (_, i) => ({ at: i, said: `line ${i}`, idea: 'x', visual: 'words', kind: 'text', piece: i % 2 ? 'scenes/backdrop' : 'scenes/before-after' }));
    const { problems } = check(story, { plan: { beats } });
    expect(problems.some((problem) => problem.includes('three "text" moments in a row'))).toBe(true);
    expect(problems.some((problem) => problem.includes('uses only text'))).toBe(true);
    expect(problems.some((problem) => problem.includes('explain with a picture'))).toBe(true);
  });

  it('holds a talking head to few moves, each with a reason, and no quota of pictures', () => {
    const story = (over: object = {}) =>
      ({
        title: 'x', theme: 'modern', captions: 'ink-tab', plan: 'plan.json', footage: { file: 'footage.mp4', duration: 10, uncut: true },
        overlays: [], zooms: [{ start: 4, end: 6, scale: 1.1 }], ...over,
      }) as unknown as Storyboard;
    const talk = { at: 0, said: 'hello', kind: 'talk' };
    const plan = { beats: [talk, { ...talk, at: 4 }, { ...talk, at: 8 }, { ...talk, at: 9 }] };
    // One zoom in ten seconds of plain talking is a complete edit.
    expect(check(story(), { plan }).problems).toEqual([]);

    const chart = { at: 5, said: 'it grew', idea: 'growth', visual: 'a line', kind: 'chart', piece: 'd3/line-chart' };
    const drawn = story({ overlays: [{ piece: 'd3/line-chart', start: 5, end: 8 }] });
    const unexplained = check(drawn, { plan: { beats: [talk, chart] } }).problems;
    expect(unexplained).toHaveLength(2);
    expect(unexplained[0]).toContain('needs "why"');
    expect(unexplained[1]).toContain('sample words and figures');
    const real = story({ overlays: [{ piece: 'd3/line-chart', start: 5, end: 8, props: { title: 'Views', unit: '', items: [{ label: 'May', value: 1 }, { label: 'June', value: 3 }], points: [1, 3], note: '', label: '', value: 3 } }] });
    expect(check(real, { plan: { beats: [talk, { ...chart, why: 'the size of the change' }] } }).problems).toEqual([]);

    const busy = story({ zooms: [0.5, 2, 3.5, 5, 6.5, 8].map((start) => ({ start, end: start + 1, scale: 1.1 })) });
    expect(check(busy, { plan }).problems[0]).toContain('6 moves in 10 s of talking head');
    // Hard punches hide jump cuts: they are not moves. And a video that exists keeps the rules it was made under.
    expect(check({ ...busy, zooms: [...busy.zooms.map((z: object) => ({ ...z, ramp: 0 })), { start: 5, end: 6, scale: 1.1 }] } as Storyboard, { plan }).problems).toEqual([]);
    expect(check(busy, { plan, made: true }).problems).toEqual([]);
    expect(check(story({ zooms: [] }), { plan }).problems[0]).toContain('Nothing changes for 10.0 s');
  });

  it('reports malformed input as a problem instead of throwing', () => {
    expect(check([] as unknown as Storyboard).problems).toHaveLength(1);
    expect(check({ title: 'x', theme: 'minimal', shots: 'no' }).problems.length).toBeGreaterThan(0);
  });
});

describe('ideas', () => {
  const real = { edl: { duration: { after: 36.167 } }, faces: { duration: 36.167 } };
  const [first] = talkingHead.sections as { id: string }[];
  /** The example with nothing in its first 3 seconds, and one idea there: a big word. */
  const withIdeas = (...ideas: Record<string, unknown>[]) => ({ ...copy(talkingHead), ideas }) as Storyboard;
  const idea = (more: Record<string, unknown> = {}) => ({
    section: first!.id,
    id: 'closer',
    title: 'Closer on you',
    why: 'The viewer looks at your face at the most important word.',
    change: { zooms: [], overlays: [] },
    ...more,
  });

  it('accepts an idea the video could be made with, and says nothing of it in the summary of the video', () => {
    const result = check(withIdeas(idea()), real);
    expect(result.problems).toEqual([]);
    expect(result.summary).toEqual(check(talkingHead, real).summary);
  });

  it('refuses an idea that could not be drawn, naming the idea and what is wrong', () => {
    const { problems } = check(withIdeas(idea({ change: { overlays: [{ piece: 'text/does-not-exist', start: 0.2, end: 1 }] } })), real);
    expect(problems.length).toBeGreaterThan(0);
    expect(problems.every((problem) => problem.startsWith('Idea 1 "closer", once chosen:'))).toBe(true);
    expect(problems.join(' ')).toContain('text/does-not-exist');
  });

  it('holds the way back ("before") to the same pieces, so nothing unknown is ever loaded', () => {
    const back = idea({ id: 'before', title: 'As it was before', change: { overlays: [{ piece: '../../secret', start: 0.2, end: 1 }] } });
    expect(check(withIdeas(back), real).problems.join(' ')).toContain('../../secret');
  });

  it('refuses an idea that brings in an item taken off the menu, which a storyboard may still show', () => {
    const shared = copy(base.shared);
    const overlays = shared.categories.find((category) => category.id === 'overlays')!;
    overlays.retired.push(...overlays.items.splice(overlays.items.findIndex((item) => item.ref === 'overlays/mark-circle'), 1));
    const entry = { piece: 'overlays/mark-circle', start: 0.2, end: 1 };
    const tried = withIdeas(idea({ change: { overlays: [entry] } }));
    expect(check(tried, real).problems).toEqual([]);
    expect(check(tried, { ...real, shared }).problems).toEqual(['Idea 1 "closer": "overlays/mark-circle" is off the menu. Choose one that the library still lists.']);
    const shown = { ...copy(talkingHead), overlays: [...talkingHead.overlays, entry] } as unknown as Storyboard;
    expect(check(shown, { ...real, shared }).problems.join(' ')).not.toContain('off the menu');
  });

  it('keeps an idea inside its section, and to the lists it may change', () => {
    expect(check(withIdeas(idea({ change: { zooms: [{ start: 30, end: 31, scale: 1.1 }] } })), real).problems[0]).toContain('outside section');
    expect(check(withIdeas(idea({ change: { theme: 'modern' } })), real).problems[0]).toContain('not "theme"');
    expect(check(withIdeas(idea({ section: 'nowhere' })), real).problems[0]).toContain('"section" is one of hook, prompt');
  });

  it('allows three ideas a section and one suggested, and the way back beside them', () => {
    const many = ['a', 'b', 'c'].map((id) => idea({ id }));
    expect(check(withIdeas(...many, idea({ id: 'before' })), real).problems).toEqual([]);
    expect(check(withIdeas(...many, idea({ id: 'd' })), real).problems[0]).toContain('more than 3 ideas');
    expect(check(withIdeas(idea({ id: 'a', suggested: true }), idea({ id: 'b', suggested: true })), real).problems[0]).toContain('already has a suggested idea');
  });

  it('says how many ideas a storyboard may hold', () => {
    const { problems } = check(withIdeas(...Array.from({ length: 121 }, (_, n) => idea({ id: `i${n}` }))), real);
    expect(problems).toEqual([expect.stringContaining('at most 120')]);
  });

  it('is for a talking head only', () => {
    expect(check({ ...faceless, ideas: [idea()] }).problems[0]).toContain('talking-head');
  });
});

describe('styles', () => {
  it('lets a style repaint only the theme it was made for', () => {
    const colours = { colors: { accent: '#FFD23F' }, fonts: { display: 'Montserrat' } };
    expect(check({ ...faceless, style: colours }).problems[0]).toContain('would repaint the "minimal" theme');
    expect(check({ ...faceless, style: { ...colours, theme: 'minimal' } }).problems).toEqual([]);
    expect(check({ ...faceless, style: { fonts: { display: 'Montserrat' }, pace: {} } }).problems).toEqual([]);
    // A video that exists keeps re-making under the style it was made with.
    expect(check({ ...faceless, style: colours }, { made: true }).problems).toEqual([]);
  });

  it('needs the profile to exist when the storyboard names it, and knows no other names', () => {
    expect(check({ ...faceless, style: 'profile' }).problems[0]).toContain('no style profile yet');
    expect(check({ ...faceless, style: 'profile' }, { style: { fonts: { display: 'Sora' } } }).problems).toEqual([]);
    expect(check({ ...faceless, style: 'someone-elses' }).problems[0]).toContain('does not exist');
  });
});

describe('custom themes', () => {
  it('checks a storyboard in a custom theme against its parent’s pieces', () => {
    const custom = resolveCustomTheme(
      { slug: 'my-brand', title: 'Mine', summary: null, extends: 'minimal', manifest: { colors: { accent: '#FF0066' } } },
      catalog.get('minimal')!,
    );
    const themes = (slug: string) => (slug === 'my-brand' ? custom : catalog.get(slug));
    expect(check({ ...faceless, theme: 'my-brand' }, { themes }).problems).toEqual([]);
  });

  it('over a bright picture, offers the theme’s own caption styles that have a box', () => {
    const items = [{ id: 'marker-slip', name: 'Marker slip' }, { id: 'marker-box', name: 'Marker box', backed: true }];
    const custom = resolveCustomTheme(
      { slug: 'my-brand', title: 'Mine', summary: null, extends: 'minimal', manifest: {}, items: [{ kind: 'captions', category: 'captions', id: 'styles', name: 'Captions', description: null, meta: { items } }] },
      catalog.get('minimal')!,
    );
    const themes = (slug: string) => (slug === 'my-brand' ? custom : catalog.get(slug));
    const faces = { captionBand: { light: 0.6 } };
    const over = (captions: string) => check({ ...talkingHead, theme: 'my-brand', captions }, { themes, faces }).problems.filter((problem) => problem.startsWith('captions "'));
    expect(over('marker-slip')).toEqual([expect.stringMatching(/^captions "marker-slip": plain letters .* outline: marker-box, clean, /)]);
    expect(over('marker-box')).toEqual([]);
    // One every theme can use: plain letters get a shade there.
    expect(over('clean')).toEqual([]);
  });

  it('does the same over a busy picture, such as a patterned top', () => {
    const plain = (busy: number) =>
      check({ ...talkingHead, theme: 'minimal', captions: 'top-line' }, { faces: { captionBand: { light: 0, busy } } }).problems.filter((problem) => problem.startsWith('captions "'));
    expect(plain(0.8)).toEqual([expect.stringMatching(/busy for 80% of the clip/)]);
    expect(plain(0.1)).toEqual([]);
  });

  it('holds a graphic to the safe zone of the apps the video is for', () => {
    const at = (y: number, height: number, more: Storyboard = {}) =>
      check({ ...talkingHead, ...more, overlays: [{ piece: 'text/lower-third', start: 1, end: 3, region: { x: 120, y, width: 700, height } }] }, { edl: { duration: { after: 36.167 } }, faces: { duration: 36.167 } })
        .problems.filter((problem) => /under the app's|into the app's/.test(problem));
    expect(at(240, 300)).toHaveLength(1); // clear on TikTok, under the top bar on the other two
    expect(at(240, 300, { platforms: ['tiktok'] })).toEqual([]);
    expect(at(1100, 360)).toEqual([]);
    expect(at(1100, 360, { ads: true })).toHaveLength(1); // an ad has a button there
  });

  it('names the apps it knows when "platforms" holds something else', () => {
    for (const platforms of [['vine'], [], 'tiktok', [{}]]) {
      expect(check({ ...faceless, platforms }).problems).toEqual([expect.stringMatching(/"platforms" lists the apps.*"instagram", "tiktok", "youtube"/)]);
    }
    expect(check({ ...faceless, ads: 'yes' }).problems).toEqual([expect.stringMatching(/"ads" is true/)]);
  });
});

describe('a storyboard that is too large', () => {
  const video = (more: object) => ({ ...copy(talkingHead), sections: undefined, ...more }) as unknown as Storyboard;
  const moments = (n: number) => Array.from({ length: n }, (_, i) => ({ piece: 'moments/feed', start: i * 3, end: i * 3 + 3, cutaway: true }));

  it('is refused by its size, before the checks that compare every entry with every other', () => {
    const started = performance.now();
    const { problems } = check(video({ footage: { file: 'footage.mp4', duration: 7000 }, overlays: moments(10_000) }));
    expect(problems).toEqual([expect.stringContaining('"overlays" has 10000 entries')]);
    expect(performance.now() - started).toBeLessThan(500);
  });

  it('is refused for a clip length no video has, whatever type it is written in', () => {
    const lasting = (duration: unknown) => check(video({ footage: { file: 'footage.mp4', duration } })).problems;
    expect(lasting(1e9)).toEqual([expect.stringContaining('a clip is at most 7200 s')]);
    for (const duration of ['1000000000', [3_000_000], null]) expect(lasting(duration)).toEqual([expect.stringContaining('as a number')]);
  });

  it('is refused for its shots, with footage or without, and for the beats of its plan', () => {
    const shots = Array.from({ length: 301 }, () => ({}));
    expect(check(video({ shots })).problems).toEqual([expect.stringContaining('"shots" has 301 entries')]);
    expect(check({ ...copy(faceless), shots } as unknown as Storyboard).problems).toEqual([expect.stringContaining('"shots" has 301 entries')]);
    expect(check(video({ plan: 'plan.json' }), { plan: { beats: shots } }).problems).toEqual([expect.stringContaining('"beats" has 301 entries: a plan')]);
  });

  it('is refused for long names, long texts and too many values, however deep', () => {
    expect(check(video({ overlays: [{ piece: 'x'.repeat(201), start: 1, end: 2 }] })).problems).toEqual([expect.stringContaining('"piece" holds 201 characters')]);
    expect(check(video({ title: 'x'.repeat(10_001) })).problems).toEqual([expect.stringContaining('"title" holds 10001 characters')]);
    const deep = Array.from({ length: 300 }, () => Array.from({ length: 101 }, () => 1));
    expect(check(video({ props: { deep } })).problems).toEqual([expect.stringContaining('more than 30000 values')]);
  });

  it('is refused for a list where a name goes, which every message would repeat', () => {
    const shot = { id: ['a', 'b'], candidates: Array(3).fill(null) };
    expect(check({ ...copy(faceless), shots: [shot] } as unknown as Storyboard).problems).toEqual(['"id" is a text, not a list.']);
    expect(check({ ...copy(faceless), shots: [{ id: 'a', candidates: Array(301).fill(null) }] } as unknown as Storyboard).problems).toEqual([expect.stringContaining('"candidates" has 301 entries')]);
  });

  it('is refused for a time that is not a number, and for too much text in all', () => {
    const captionTrack = (start: unknown) => check(video({ captionTrack: [{ start, end: 5, hide: true }] })).problems;
    for (const start of ['1', `${' '.repeat(9000)}1`, [1]]) expect(captionTrack(start)).toEqual([expect.stringContaining('"start" is a number, not')]);
    expect(check({ ...copy(faceless), lead: '0.1' } as unknown as Storyboard).problems).toEqual(['"lead" is a number, not the text "0.1".']);
    expect(check(video({ notes: Array(31).fill('x'.repeat(10_000)) })).problems).toEqual([expect.stringContaining('more than 300000 characters')]);
  });

  it('is read quickly when its narration is a long run of punctuation', () => {
    const shot = copy(faceless).shots[0]!;
    const shots = Array.from({ length: 27 }, (_, i) => ({ ...shot, id: `s${i}`, narration: `${','.repeat(9_900)}a` }));
    const started = performance.now();
    check({ ...copy(faceless), plan: undefined, sections: undefined, shots } as unknown as Storyboard);
    expect(performance.now() - started).toBeLessThan(1000);
  });

  it('is not refused for the lists that go word by word, which a long talk fills', () => {
    const { problems } = check(video({ captionBreaks: Array.from({ length: 400 }, (_, i) => i + 1) }));
    expect(problems.join()).not.toMatch(/entries/);
  });

  it('gets the first problems, not a page of thousands', () => {
    const overlays = Array.from({ length: 300 }, () => ({ piece: 'moments/none', start: 1, end: 5 }));
    const { problems } = check(video({ overlays }));
    expect(problems.length).toBeLessThanOrEqual(201);
    expect(problems.join('').length).toBeLessThan(101_000);
    expect(problems.at(-1)).toMatch(/^And \d+ more problems/);
  });

  it('refuses an idea that would take a list over the limit, as the pipeline does', () => {
    const sections = [{ id: 'one', title: 'One', start: 0, end: 400 }, { id: 'two', title: 'Two', start: 400, end: 900 }];
    const zooms = (n: number, from: number) => Array.from({ length: n }, (_, i) => ({ start: from + i, end: from + i + 1, scale: 1.05 }));
    const idea = { section: 'one', id: 'more', title: 'More', why: 'More.', change: { zooms: zooms(1, 5) } };
    const { problems } = check(video({ footage: { file: 'footage.mp4', duration: 900, uncut: true }, overlays: [], layouts: undefined, transitions: [], captionTrack: undefined, sections, zooms: zooms(300, 401), ideas: [idea] }), { made: true });
    expect(problems).toEqual([expect.stringContaining('once chosen: "zooms" has 301 entries')]);
  });
});

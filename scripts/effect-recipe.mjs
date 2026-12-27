// What `npm run effect:bench` draws: an item's recipe (its "bench" in library/quality.json) as storyboards for one clip.

/** Clips are cut to this many seconds: one effect needs no more, and every column is drawn whole. */
export const longestClip = 10;

/** The lists of a storyboard whose entries have times, and which key each time is. */
const TIMES = { overlays: ['start', 'end'], zooms: ['start', 'end'], captionTrack: ['start', 'end'], effects: ['at'], transitions: ['at'], layouts: ['at'], sounds: ['at'] };
const entriesOf = (part) => Object.keys(TIMES).flatMap((list) => (part[list] ?? []).map((entry) => ({ list, entry })));

/** An item's recipe, with other options for its first graphic or effect laid over it. */
export function recipeFor(items, name, props = null) {
  const recipe = items[name]?.bench;
  if (!recipe) throw new Error(`"${name}" has no "bench" recipe in library/quality.json. Run npm run effect:bench for the ones that do.`);
  if (!props) return recipe;
  const copy = structuredClone(recipe);
  const entry = copy.add.overlays?.[0] ?? copy.add.effects?.[0];
  if (entry) entry.props = { ...entry.props, ...props };
  else {
    const timed = copy.add.zooms?.[0] ?? copy.add.layouts?.[0] ?? copy.add.transitions?.[0];
    if (!timed) throw new Error(`"${name}" takes no options: change its own code instead.`);
    Object.assign(timed, props);
  }
  return copy;
}

/** Every time in a part of a storyboard, moved by `shift` seconds. */
function moved(part, shift) {
  const copy = structuredClone(part);
  for (const { list, entry } of entriesOf(copy)) for (const key of TIMES[list]) if (typeof entry[key] === 'number') entry[key] = Math.round((entry[key] + shift) * 1000) / 1000;
  return copy;
}

/** The storyboard with the item and the one without it. The item lands on the clip's nearest word, and "base" moves with it. */
export function storyboardsOf(recipe, clip) {
  const base = recipe.base ?? {};
  const starts = entriesOf(recipe.add).map(({ entry }) => entry.start ?? entry.at);
  const ends = entriesOf({ ...recipe.add }).concat(entriesOf(base)).map(({ entry }) => entry.end ?? entry.at + (entry.seconds ?? 0));
  let shift = 0;
  if (starts.length) {
    const first = Math.min(...starts);
    const last = Math.max(...ends);
    if (last > clip.duration) throw new Error(`The recipe needs ${last} s and the clip "${clip.name}" is ${clip.duration} s long. Use a clip of 5 to 10 seconds.`);
    const near = clip.words.map((word) => word.start - first).filter((by) => last + by <= clip.duration).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    if (near !== undefined && Math.abs(near) <= 0.6) shift = near;
  }
  const frame = { title: 'Effect bench', theme: recipe.theme, footage: { file: 'footage.mp4', duration: clip.duration, uncut: true } };
  return { without: { ...frame, ...moved(base, shift) }, with: { ...frame, ...moved(base, shift), ...moved(recipe.add, shift) } };
}

/** When the item is on screen in a storyboard; a caption style is there all the time, so its first seconds stand for it. */
export function spanOf(storyboard, recipe) {
  const mine = entriesOf(Object.fromEntries(Object.keys(recipe.add).map((list) => [list, storyboard[list]])));
  if (!mine.length) return { start: 0.4, end: Math.min(storyboard.footage.duration, 4.4) };
  const at = ({ list, entry }) => (list === 'transitions' ? entry.at - (entry.seconds ?? 0.4) / 2 : (entry.start ?? entry.at));
  const to = ({ list, entry }) => (list === 'transitions' ? entry.at + (entry.seconds ?? 0.4) / 2 : (entry.end ?? entry.at + (entry.seconds ?? 0)));
  return { start: Math.min(...mine.map(at)), end: Math.max(...mine.map(to)) };
}

/** The stills: as it arrives, in the middle, and before it goes. */
export const momentsOf = ({ start, end }) => [0.12, 0.5, 0.85].map((part) => start + (end - start) * part);

// What the templates that put App screens (library/ui/apps) over a speaker share: how far the picture sinks under a window, and the entries.
export const APPS = 'ui/apps';
const TOP = 256, AIR = 26;            // library/ui/apps/app.js: where a window starts, and how far its lower edge reaches over the hair
/** Where the chin comes to stand under a window `height` px high. The hair starts four tenths of the tracked face above it (_kit.js, headOf). */
export function chinUnder(faces, height) {
  const {y, h} = faces.bounds, hair = (y - h * .4) * 1920;
  return Math.round((y + h) * 1920 + Math.max(0, TOP + height - AIR - hair));
}
/** One app screen of a row: `joined` says whether another window stands right before and right after it. */
export const screen = (piece, start, end, props, joined, more = {}) => ({piece: `moments/${piece}`, theme: APPS, start, end, cutaway: true, ...more, props: {...props, joined}});
/** The caption track that leaves the captions out while a window is up. */
export const hideUnder = overlays => overlays.filter(o => o.theme === APPS).map(o => ({start: o.start, end: o.end, hide: true}));

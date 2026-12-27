// How far each library item has got (library/quality.json): "draft" until it has been judged on real clips, "passed" when it
// works on every one of them, "hidden" when it does not (or a better one does its job). An item that is not listed is a draft.
//   "overlays/stat-card"        a piece, as a storyboard names it, in every theme that has it
//   "captions/pill@minimal"     the one in that theme only (it wins over the line without a theme)
//   "effects/…", "transitions/…", "layouts/…", "camera/…"
// A hidden item is off the menu: agents are not offered it and an idea may not use it. A storyboard that names it still works.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';

export const STATUSES = ['draft', 'passed', 'hidden'];
/** Kinds with no catalog behind them: they are part of the storyboard format, so there is nothing to take off a menu. */
const BUILT_IN = ['layouts', 'camera'];
/** Effects every theme shares live in folders of their own; a storyboard names them all in "effects". */
const EFFECT_FOLDERS = ['signature', 'overlay-fx', 'element-fx', 'edit-fx'];
const KEY = /^[a-z0-9]+\/[a-z0-9_-]+(@[a-z0-9-]+)?$/i;

/** library/quality.json's "items", or none. */
export function readQuality(libraryDir) {
  const file = join(libraryDir, 'quality.json');
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).items ?? {} : {};
}

/** The name of a catalog entry in quality.json, without its theme. */
export const qualityName = (category, item) => item.piece ?? `${EFFECT_FOLDERS.includes(category) ? 'effects' : category}/${item.id}`;

/** An item's status in one theme (null for the items every theme shares). */
export function statusOf(quality, name, theme = null) {
  return (theme && quality[`${name}@${theme}`]?.status) || quality[name]?.status || 'draft';
}

/** What is wrong with the list. `known` = every "name" and "name@theme" in the catalogs. */
export function qualityProblems(quality, known) {
  const problems = [];
  for (const [key, entry] of Object.entries(quality)) {
    const builtIn = BUILT_IN.includes(key.split('/')[0]);
    if (!KEY.test(key)) problems.push(`"${key}" is not an item's name: write "<category>/<id>", or "<category>/<id>@<theme>" for one theme's.`);
    else if (!builtIn && !known.has(key)) problems.push(`"${key}" is not in the library. Fix the name, or remove the line.`);
    if (!STATUSES.includes(entry?.status)) problems.push(`"${key}": "status" is one of ${STATUSES.join(', ')}.`);
    else if (builtIn && entry.status === 'hidden') problems.push(`"${key}" cannot be hidden: it is part of the storyboard format, not a library item.`);
  }
  return problems;
}

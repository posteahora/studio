// COPIED from library/_shared/variant.js in this repository.
// Do not edit here. Change library/_shared/variant.js, then run: npm run engine:sync
// The look of one video inside its theme. A theme may draw all of its blocks in more than one way: theme.json "variants",
// [{"id", "title", "description"}], the first being the default. A storyboard names one with "variant", and the whole video
// wears it: a piece of the theme gets its id when it mounts, and a caption style, a transition or an effect made for one
// look says which in its catalog ("variant").
//
// Pure, like palette.js: the renderer, the live preview, the caches and the checker use this one file (the service has a
// copy, packages/engine/vendor/variant.js, made by npm run engine:sync).

/** A theme's looks, well-formed ones only: a private theme is its owner's file. */
export const variantsOf = variants => (Array.isArray(variants) ? variants : []).filter(v => v && typeof v === 'object' && typeof v.id === 'string' && /^[a-z0-9][a-z0-9-]{0,39}$/.test(v.id));

/** The id of the look a video wears, or null for a theme that has one look only. Anything unknown falls back to the default. */
export function variantOf(spec, variants) {
  const own = variantsOf(variants);
  return own.length ? (own.find(v => v.id === spec) ?? own[0]).id : null;
}

/** What is wrong with a storyboard's "variant", as a sentence, or null. `variants` are the theme's own (theme.json). */
export function variantProblem(spec, variants, theme = 'this theme') {
  if (spec === undefined || spec === null) return null;
  const ids = variantsOf(variants).map(v => v.id);
  if (!ids.length) return `The theme "${theme}" has one look, so "variant" does nothing there. Remove "variant" from the storyboard.`;
  if (typeof spec !== 'string') return `"variant" is the id of a look, as text: ${ids.join(', ')}.`;
  return ids.includes(spec) ? null : `The look "${spec.slice(0, 60)}" does not exist in ${theme}. Write "variant" as one of: ${ids.join(', ')}, or leave it out for ${ids[0]}.`;
}

/**
 * The caption styles of a storyboard that belong to another look than the video's. `styles` is [{id, variant}], the theme's
 * own caption catalog; a style without a "variant" goes with every look.
 */
export function captionVariantProblems(storyboard, styles, variants, theme = 'this theme') {
  const worn = variantOf(storyboard.variant, variants); if (!worn) return [];
  const track = (Array.isArray(storyboard.captionTrack) ? storyboard.captionTrack : []).filter(c => c && typeof c === 'object' && !c.theme && !c.hide).map(c => c.style);
  const fits = styles.filter(s => s.variant === worn).map(s => s.id);
  return [...new Set([storyboard.captions, ...track])].flatMap(id => {
    const style = styles.find(s => s.id === id);
    return style?.variant && style.variant !== worn ? [`captions "${id}" belong to the look "${style.variant}" of ${theme}, and this video wears "${worn}". Use one of: ${fits.join(', ')}, or set "variant": "${style.variant}" for the whole video.`] : [];
  });
}

/**
 * The same for the entries of `list`, "transitions" or "effects": `items` are the theme's own, [{id, group, variant}]. The
 * answer names the one of the same group in the look the video wears.
 */
export function namedVariantProblems(storyboard, list, items, variants, theme = 'this theme') {
  const worn = variantOf(storyboard.variant, variants); if (!worn) return [];
  const arrayOf = value => Array.isArray(value) ? value : [];
  const entries = [...arrayOf(storyboard[list]), ...(list === 'transitions' ? arrayOf(storyboard.shots).map(shot => shot?.transition) : [])].filter(e => e && typeof e === 'object' && !e.theme);
  return [...new Set(entries.map(e => e.name))].flatMap(id => {
    const item = items.find(i => i.id === id); if (!item?.variant || item.variant === worn) return [];
    const same = items.filter(i => i.variant === worn), fits = same.filter(i => i.group === item.group);
    return [`${list}: "${id}" belongs to the look "${item.variant}" of ${theme}, and this video wears "${worn}". Use ${(fits.length ? fits : same).map(i => `"${i.id}"`).join(' or ')} instead, or set "variant": "${item.variant}" for the whole video.`];
  });
}

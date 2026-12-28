// Loads any library piece into an element and returns one uniform handle:
//   const piece = await loadPiece(el, 'd3/bar-chart', {title: 'My data'}, 'futuristic');
//   piece.seek(1.5);            // draw the piece exactly as it looks at 1.5 seconds
//   piece.duration, piece.loops
//   piece.dispose();            // free its resources (matters for 3D pieces) before removing el
// seek(t) is synchronous and depends only on t (a piece that plays a clip answers with a promise: the frame is drawn once it resolves), which is what lets the dashboard,
// the rough-draft player and the renderer all share the same pieces.

// Which bundled library each category draws with (HUD overlays are SVG drawn with D3).
import {themePath, COMMON} from '/library/_shared/themes.js';
import {dressKit, loadStyleFonts} from '/library/_shared/style.js';
import {fillMe} from '/library/_shared/settings.js';
import {shadesOf, wornPalette} from '/library/_shared/palette.js';
import {variantOf} from '/library/_shared/variant.js';
import {propsFor, samplesFor} from '/library/_shared/samples.js';
const vendor = {d3: 'd3-7.9.2.min.js', hud: 'd3-7.9.2.min.js', panels: 'd3-7.9.2.min.js', text: 'd3-7.9.2.min.js', overlays: 'd3-7.9.2.min.js', three: 'three-0.160.1.min.js', moments: 'three-0.160.1.min.js', lottie: 'lottie-5.12.2.min.js'};
const global = {d3: 'd3', hud: 'd3', panels: 'd3', text: 'd3', overlays: 'd3', three: 'THREE', moments: 'THREE', lottie: 'lottie'};
const scripts = {};
const script = src => scripts[src] ??= new Promise((ok, bad) => {
  const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => bad(Error('Could not load ' + src)); document.head.append(s);
});

const themes = {};
/** A theme's description (library/themes/<theme>/theme.json): its categories, fonts and colors. */
export const loadTheme = theme => themes[theme] ??= fetch(`/library/${themePath(theme)}/theme.json`).then(r => { if (!r.ok) throw Error(`No such theme: ${theme}`); return r.json(); });

const fonts = {};
/** Every font in a theme, declared and ready to draw with. Resolves with the font catalog items. */
export const loadThemeFonts = theme => fonts[theme] ??= (async () => {
  const catalog = await (await fetch(`/library/${themePath(theme)}/fonts/catalog.json`)).json();
  const tag = document.createElement('style');
  tag.textContent = catalog.items.map(f => `@font-face{font-family:"${f.family}";src:url("/library/${themePath(theme)}/fonts/${f.file}");font-weight:${f.file.includes('Variable') ? '100 900' : f.weights[0]};font-display:block}`).join('\n');
  document.head.append(tag);
  // Pieces measure text when they mount, so the fonts they draw with must be loaded first.
  const {pieceFonts = []} = await loadTheme(theme);
  await Promise.all(pieceFonts.map(font => document.fonts.load(font)));
  return catalog.items;
})();

export function parsePieceId(id) {
  const [category, name] = String(id || '').split('/');
  if (!/^[a-z0-9]+$/.test(category || '') || !/^[a-z0-9-]+$/.test(name || '')) throw Error(`Bad piece id "${id}". Expected <category>/<name>, e.g. d3/bar-chart`);
  return {category, name};
}

/** A theme's kit (kit.js, or hud.js for futuristic), dressed in `style` before any piece mounts (library/_shared/style.js). */
const kits = {}, plain = new WeakMap();
async function styleKit(theme, style, palette) {
  if (!style && !palette) return;
  const kit = await (kits[theme] ??= (async () => { for (const file of ['kit.js', 'hud.js']) { try { return await import(`/library/${themePath(theme)}/${file}`); } catch {} } return null; })());
  // A kit with colour sets puts one on as a whole (its wear()); what is left of the style for it is the fonts.
  if (palette && kit?.wear) { kit.wear(palette); if (style) { if (!plain.has(style)) plain.set(style, {...style, colors: undefined}); dressKit(kit, plain.get(style)); } }
  else if (kit && style) dressKit(kit, style);
  await loadStyleFonts(style);
}

/** The theme's own piece, else the shared one (library/_shared/common). A theme piece that exists but fails to load still throws. */
async function importPiece(theme, category, name) {
  const own = `/library/${themePath(theme)}/${category}/pieces/${name}.js`;
  try { return await import(own); } catch (error) {
    if ((await fetch(own, {method: 'HEAD'})).ok) throw error;
    try { return await import(`/library/${COMMON}/${category}/pieces/${name}.js`); } catch { throw Error(`No such piece: ${category}/${name} (not in ${themePath(theme)} or ${COMMON})`); }
  }
}

/** What a shared piece draws with: the theme's `look` (theme.json), with a style's accents and fonts swapped in. */
async function lookOf(theme, style, palette) {
  const look = {...LOOK, ...((await loadTheme(theme)).look ?? {})};
  if (palette) { const s = shadesOf(palette); Object.assign(look, {surface: s.graphite, ink: s.light, dim: s.dim, line: s.mute, accent: s.mark, accent2: s.second}); }
  if (!palette && style?.colors?.accent) look.accent = style.colors.accent;
  if (!palette && style?.colors?.accent2) look.accent2 = style.colors.accent2;
  if (style?.fonts?.display) look.head = style.fonts.display;
  if (style?.fonts?.text) look.body = style.fonts.text;
  return look;
}
const LOOK = {surface: '#2b2b2e', ink: '#f5f5f2', dim: '#9a9a9f', line: '#5d5d62', accent: '#ff5a1f', accent2: '#e8e5de',
  head: 'Montserrat', headWeight: 800, body: 'Inter Tight', mono: 'Space Mono', card: 'flat', radius: 28, lean: 0};

/** The colours a video wears in this theme, or null for a theme without colour sets. `spec` is the storyboard's "palette"; without it, the theme's default. */
export const paletteFor = async (theme, spec = null, style = null) => wornPalette(spec, (await loadTheme(theme)).palettes, style);

/** The theme's frame (its ground and heading colours) in the video's colours: dark, or light where theme.json says "ground": "light". `spec` is the storyboard's "palette". */
export async function frameOf(theme, spec = null, style = null) {
  const {frame, palettes} = await loadTheme(theme), palette = wornPalette(spec, palettes, style);
  if (!palette) return frame;
  const [background, headingColor] = frame?.ground === 'light' ? [palette.light, palette.dark] : [palette.dark, palette.light];
  return {...frame, background, headingColor};
}

/**
 * Mount a piece. `style` (optional) is a resolved style (library/_shared/style.js): the theme's colours and fonts swapped for it.
 * `spec` (optional) is the storyboard's "palette": which of the theme's colour sets to draw in, or the user's own colours.
 * `variant` (optional) is the storyboard's "variant": which of the theme's looks to draw in.
 */
export async function loadPiece(el, id, props, theme = 'editorial', style = null, spec = null, variant = null) {
  const {category, name} = parsePieceId(id);
  if (vendor[category] && !window[global[category]]) await script('/library/_shared/vendor/' + vendor[category]);
  await loadThemeFonts(theme);
  const palette = await paletteFor(theme, spec, style);
  await styleKit(theme, style, palette);
  if (category === 'lottie') {
    const response = await fetch(`/library/${themePath(theme)}/lottie/animations/${name}.json`);
    if (!response.ok) throw Error(`No such piece: ${id}`);
    const data = await response.json(), frames = data.op - data.ip;
    const anim = window.lottie.loadAnimation({container: el, renderer: 'svg', loop: false, autoplay: false, animationData: data});
    return {duration: frames / data.fr, loops: Boolean(data.meta?.loop), meta: {}, background: data.meta?.background, dispose: () => anim.destroy(), seek: t => anim.goToAndStop(Math.max(0, Math.min(frames - .001, t * data.fr)), true)};
  }
  const module = await importPiece(theme, category, name);
  const defaults = {...fillMe(module.defaults), ...propsFor(id, props)};   // `{me.handle}` placeholders from the user's settings
  const handle = await module.mount(el, props ? {...defaults, ...props} : defaults, {look: await lookOf(theme, style, palette), theme, palette, variant: variantOf(variant, (await loadTheme(theme)).variants), samples: samplesFor(theme, id)});
  // A piece that opens by itself (meta.opens) but stands open beside a transition skips its opening, and is back on its own
  // clock, which the words were timed on, before its second second.
  const seek = module.meta.opens && props?.opened ? t => handle.seek(t < 1.4 ? .42 + t * .7 : t) : handle.seek;
  return {duration: module.meta.duration, loops: Boolean(module.meta.loop), meta: module.meta, seek, dispose: () => el.__dispose?.()};
}


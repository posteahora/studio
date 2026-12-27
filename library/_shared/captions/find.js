// Finds the caption style a storyboard names, and loads what it draws with (browser only).
import {themePath} from '../themes.js';
import {styles as shared, FONTS} from './styles.js';

/** The theme's own style of that name, else the shared one; undefined if there is neither. */
export async function findCaptionStyle(theme, id) {
  const {styles} = await import(`/library/${themePath(theme)}/captions/styles.js`);
  return styles.find(s => s.id === id) ?? shared.find(s => s.id === id);
}
export const isShared = style => shared.includes(style);

const declared = new Set();
/** Loads the fonts of a caption style. A shared style's are declared here, whatever the theme; a theme's own come with loadThemeFonts. */
export async function loadCaptionFonts(style) {
  if (!isShared(style)) { await document.fonts.load(`20px "${style.font}"`); return; }
  await Promise.all((style.fonts ?? [style.font]).map(async family => {
    const [file, weight] = FONTS[family];
    if (!declared.has(family)) {
      declared.add(family); const tag = document.createElement('style');
      tag.textContent = `@font-face{font-family:"${family}";src:url("/library/themes/${file}");font-weight:${weight};font-display:block}`;
      document.head.append(tag);
    }
    await document.fonts.load(`${weight.split(' ')[0]} 20px "${family}"`);
  }));
}

import { randomBytes } from 'node:crypto';

/**
 * Who a sandboxed page is looking for, when it has no cookies to say so.
 *
 * On a person's own computer the preview shares the web app's address (`oneAddress`), so its pages run in a sandbox
 * with no origin: they can reach nothing of the app's, and the browser sends no cookie from them. What they may read
 * is named by a pass instead: a long random name, made when a signed link is opened, that stands where the project's
 * or the theme's own name stands in an address (`/projects/<pass>/storyboard.json`). Whoever does not have it is told
 * there is no such thing.
 */
export interface ProjectPass {
  userId: string;
  projectId: string;
  project: string;
}
export interface ThemePass {
  userId: string;
  slug: string;
}

const LIFE = 3600_000;
const MOST = 5000;
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz234567';
/** 160 random bits, in the letters a project's and a theme's name may use, and short enough to be one. */
const name = (prefix: string) => `${prefix}-${[...randomBytes(32)].map((byte) => ALPHABET[byte & 31]).join('')}`;

export function makePasses(now: () => number = Date.now) {
  const store = <T>(prefix: string) => {
    const known = new Map<string, { value: T; until: number }>();
    return {
      issue(value: T): string {
        // The same thing again is the same pass, for longer: a page that asks over and over pushes nobody's out.
        const what = JSON.stringify(value);
        for (const [key, entry] of known) {
          if (entry.until <= now()) known.delete(key);
          else if (JSON.stringify(entry.value) === what) {
            entry.until = now() + LIFE;
            return key;
          }
        }
        for (const key of known.keys()) {
          if (known.size < MOST) break;
          known.delete(key);
        }
        const pass = name(prefix);
        known.set(pass, { value, until: now() + LIFE });
        return pass;
      },
      read(pass: unknown): T | null {
        const entry = typeof pass === 'string' ? known.get(pass) : undefined;
        return entry && entry.until > now() ? entry.value : null;
      },
    };
  };
  return { projects: store<ProjectPass>('project'), themes: store<ThemePass>('own') };
}
/** Whether an address carries a pass anywhere but as the page's own theme: a page that a storyboard sent the browser to. */
export const carriesPass = (url: string) => /(?<![?&]theme=)(?:project|own)-[a-z2-7]{32}/.test(url);
export type Passes = ReturnType<typeof makePasses>;

/** The text with `pass` for `name` wherever it stands as a folder: "/projects/<name>/a.png", or "projects/<name>/a.png", which a piece asks for from the root too. */
const inFolder = (text: string, folder: string, name: string, pass: string) => text.replace(new RegExp(`(?<![A-Za-z0-9._-])${folder}/${name}/`, 'g'), `${folder}/${pass}/`);

/** The names of SVG's and HTML's own languages: written like addresses, asked for by nothing. */
const LANGUAGES = /https?:\/\/www\.w3\.org\/(?:2000\/svg|1999\/xlink|1999\/xhtml|1998\/Math\/MathML)(?=["'])/g;
/** A letter written as its number or its name in HTML: "&#47;", "&#x2f", "&sol;". */
const ESCAPED = /&(?:#x([0-9a-f]+)|#([0-9]+)|(sol|bsol|colon|tab|newline|amp|quot|apos|lt|gt|lpar|equals));?/gi;
const NAMED: Record<string, string> = { sol: '/', bsol: '\\', colon: ':', tab: '\t', newline: '\n', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', lpar: '(', equals: '=' };
const letterOf = (_all: string, hex?: string, decimal?: string, named?: string) => {
  if (named) return NAMED[named.toLowerCase()] ?? ' ';
  const code = hex ? parseInt(hex, 16) : Number(decimal);
  return code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
};
/** A text with its escapes undone, also one inside another. */
function unescaped(text: string): string {
  let read = text.replace(LANGUAGES, ' ');
  for (let turn = 0; turn < 8 && read.includes('&'); turn += 1) {
    const next = read.replace(ESCAPED, letterOf);
    if (next === read) break;
    read = next;
  }
  return read;
}
/** An unescaped text as an address is read: without the line breaks. */
function asAddress(read: string): string {
  // "\t/a" becomes "/\t/a" where a piece puts its slash in front, and that is another site's address.
  return read.replace(/^[\s\0]+(?=\/)/, '/').replace(/[\t\n\r]/g, '');
}
/** Whether a text, as a browser reads it, may name an address on another site: with its slashes, without them or with backslashes. */
const namesOutside = (read: string) => /\/\/(?! )|\\|(?:https?|wss?):/i.test(read);

const PLAIN_ADDRESS = /https?:\/\/[^\s"'<>(){}\\]+/gi;
const WORD_MARKS = /<\/?(?:b|i|em|strong|u|s|br|small|sup|sub|mark|span)\s*\/?>/gi;
const TAG = /<[a-z!/?](?:[^"'<>]|"[^"]*"|'[^']*')*>/gi;
/** The elements that ask for something or change how the page is read, and any element given an attribute. `List<String>` and `i<n` are neither. */
const LOADS = '(?:a|area|audio|base|body|button|embed|form|frame|frameset|iframe|image|img|input|link|math|meta|noscript|object|picture|script|select|source|style|svg|table|tbody|td|template|textarea|tfoot|th|thead|title|tr|track|use|video)';
const MARKUP = new RegExp(`<(?:${LOADS}(?![a-z0-9])|[a-z][^<>]*=|[!?]|[a-z]*$)`, 'i');
/** What it takes to turn an address in a text into something the page asks for, where a piece writes the text as markup. */
const STYLES = /<(?=[a-z/!?]|$)|[={}]|url\s*\(|image(?:-set)?\s*\(|@import|\\[^(\\]*\(/i;
/** An attribute or a `url(` that the text begins and does not end. */
function leavesOpen(read: string): boolean {
  if (/=\s*(?:"[^"]*|'[^']*)?$/.test(read)) return true;
  const at = read.toLowerCase().lastIndexOf('url');
  return at >= 0 && /^url\s*\([^)]*$/i.test(read.slice(at));
}

export interface StoryboardReach {
  /** The page may reach the preview's own address only: the storyboard brings markup or styles, and those could tell another site what the page holds. */
  ownOnly: boolean;
  /** Something in it is left open (a tag, an attribute, a `url(`), so what a piece writes after it could become part of an address. No pass stands in such a storyboard. */
  unfinished: boolean;
}

/** What a storyboard's own texts could make of the page they are written into. Pieces write some of them as markup. */
export function reachOf(storyboard: unknown): StoryboardReach {
  const reach = { ownOnly: false, unfinished: false };
  const look = (value: unknown): void => {
    if (typeof value === 'string') {
      const plain = unescaped(value);
      const read = asAddress(plain).replace(WORD_MARKS, ' ');
      // In markup a line break is a space: "<style\nx>" is a style.
      const markup = plain.replace(/[\t\n\r]/g, ' ').replace(WORD_MARKS, ' ');
      if (MARKUP.test(markup.replace(TAG, ' ')) || leavesOpen(read)) reach.unfinished = true;
      if (MARKUP.test(markup) || (namesOutside(read) && STYLES.test(read.replace(PLAIN_ADDRESS, ' ')))) reach.ownOnly = true;
    } else if (Array.isArray(value)) value.forEach(look);
    else if (value && typeof value === 'object') for (const [name, entry] of Object.entries(value)) (look(name), look(entry));
  };
  look(storyboard);
  if (reach.unfinished) reach.ownOnly = true;
  return reach;
}

/**
 * A storyboard as a sandboxed page is given it: wherever it names the project's folder or one of the person's own
 * themes, the pass stands there, so every address the player makes from it can be answered. A text that also names
 * another site stays as it was written, and with `themeOnly` so does every text but the theme's name. What the page may reach is held in too, by `reachOf`.
 */
export function withPasses(value: unknown, names: { project?: { name: string; pass: string }; themes: Map<string, string>; themeOnly?: boolean }, key = ''): unknown {
  if (typeof value === 'string') {
    if (key === 'theme') return names.themes.get(value) ?? value;
    if (names.themeOnly || namesOutside(asAddress(unescaped(value)))) return value;
    let text = value;
    if (names.project) text = inFolder(text, 'projects', names.project.name, names.project.pass);
    for (const [slug, pass] of names.themes) text = inFolder(text, 'library/themes', slug, pass);
    return text;
  }
  if (Array.isArray(value)) return value.map((entry) => withPasses(entry, names));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([name, entry]) => [name, withPasses(entry, names, name)]));
  return value;
}

/** The folders of the preview a sandboxed page may take scripts, styles and data from: never the web app's own scripts, which share its address. */
const SCRIPTS = ['library', 'pipeline', 'dashboard', 'embed'];
const DATA = [...SCRIPTS, 'projects', 'style', 'api/settings', 'api/projects'];

/** `pagePolicy` for a page that shares the web app's address: sandboxed, and held to the preview's own folders of it. With `ownOnly` it reaches no other site, and frames only the draft player, whose own page is held in the same way. */
export function sandboxPolicy(hashes: string[], address: string, ownOnly = false) {
  const web = ownOnly ? '' : ' https:', pictures = ownOnly ? ` ${address}` : ' https: http:';
  const at = (folders: string[]) => folders.map((folder) => `${address}/${folder}${folder === 'api/settings' ? '' : '/'}`).join(' ');
  return [
    'sandbox allow-scripts',
    "default-src 'none'",
    `script-src ${at(SCRIPTS)} blob: 'unsafe-eval' 'wasm-unsafe-eval'${hashes.map((hash) => ` 'sha256-${hash}'`).join('')}`,
    `style-src ${at(SCRIPTS)} 'unsafe-inline'${web}`,
    `img-src data: blob:${pictures}`,
    `media-src data: blob:${pictures}`,
    `font-src ${at(SCRIPTS)} data:${web}`,
    `connect-src ${at(DATA)} data: blob:${web}`,
    ownOnly ? `frame-src ${address}/pipeline/draft/` : `frame-src ${at(SCRIPTS)} https:`,
    'worker-src blob:',
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

/**
 * Runs first on every sandboxed page. A page with no origin reads even its own address as another's, so a picture or a
 * clip must be asked for openly (`crossorigin`) or a canvas that draws it is locked and the mixer hears silence. And the
 * three things that belong to the person rather than to a project (settings, their style, their music) say whose they are.
 */
export const SANDBOX_SCRIPT = `<script>
(() => {
  const params = new URLSearchParams(location.search), here = location.host;
  const pass = params.get('project') ?? params.get('theme') ?? '';
  const whose = url => { if (/^\\/(api\\/settings|style\\/profile\\.json|library\\/_shared\\/music\\/[^/]+)$/.test(url.pathname) && pass) url.searchParams.set('pass', pass); return url; };
  const local = value => { try { const url = new URL(value, document.baseURI); return url.host === here ? whose(url) : null; } catch { return null; } };
  const ask = globalThis.fetch;
  globalThis.fetch = (input, init) => { const url = typeof input === 'string' || input instanceof URL ? local(input) : null; return ask.call(globalThis, url ? url.href : input, init); };
  for (const type of [HTMLImageElement, HTMLMediaElement]) {
    const src = Object.getOwnPropertyDescriptor(type.prototype, 'src');
    Object.defineProperty(type.prototype, 'src', {...src, set(value) {
      const url = local(value);
      if (url && this.crossOrigin === null) this.crossOrigin = 'anonymous';
      src.set.call(this, url ? url.href : value);
    }});
  }
})();
</script>`;

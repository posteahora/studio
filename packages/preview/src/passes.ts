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
export type Passes = ReturnType<typeof makePasses>;

/** The text with `pass` for `name` wherever it stands as a folder: "/projects/<name>/a.png", or "projects/<name>/a.png", which a piece asks for from the root too. */
const inFolder = (text: string, folder: string, name: string, pass: string) => text.replace(new RegExp(`(?<![A-Za-z0-9._-])${folder}/${name}/`, 'g'), `${folder}/${pass}/`);

/**
 * A storyboard as a sandboxed page is given it: wherever it names the project's folder or one of the person's own
 * themes, the pass stands there, so every address the player makes from it can be answered.
 */
export function withPasses(value: unknown, names: { project?: { name: string; pass: string }; themes: Map<string, string> }, key = ''): unknown {
  if (typeof value === 'string') {
    if (key === 'theme') return names.themes.get(value) ?? value;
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

/** `pagePolicy` for a page that shares the web app's address: sandboxed, and held to the preview's own folders of it. */
export function sandboxPolicy(hashes: string[], address: string) {
  const at = (folders: string[]) => folders.map((folder) => `${address}/${folder}${folder === 'api/settings' ? '' : '/'}`).join(' ');
  return [
    'sandbox allow-scripts',
    "default-src 'none'",
    `script-src ${at(SCRIPTS)} blob: 'unsafe-eval' 'wasm-unsafe-eval'${hashes.map((hash) => ` 'sha256-${hash}'`).join('')}`,
    `style-src ${at(SCRIPTS)} 'unsafe-inline' https:`,
    'img-src data: blob: https: http:',
    'media-src data: blob: https: http:',
    `font-src ${at(SCRIPTS)} data: https:`,
    `connect-src ${at(DATA)} data: blob: https:`,
    `frame-src ${at(SCRIPTS)} https:`,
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

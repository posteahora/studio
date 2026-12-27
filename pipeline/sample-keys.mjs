// What a piece shows when a storyboard gives it nothing: the title, labels and figures it is demonstrated with
// ("Weekly views", 12, 18, 15 …). In a finished video those read as facts nobody said, so the check asks for each of them.
// Reads the text of `export const defaults = {…}` and never runs it: a piece may be a user's own.

/** The props that carry words or figures. Style props (tones, colours, sizes, positions) keep their defaults silently. */
const CONTENT = new Set(['title', 'unit', 'label', 'labels', 'items', 'value', 'values', 'total', 'points', 'series', 'rows', 'nodes', 'days', 'data', 'note', 'kicker', 'sub', 'caption', 'a', 'b']);
/** Props that are style in a piece whose meta has "says: true": all of its other props are words and figures of the video itself. */
const STYLE = new Set(['ground', 'way']);

/** The content props a piece's defaults fill with sample words or figures. Empty ones ('' or []) show nothing and are left out. */
export function sampleKeys(source) {
  const start = /export\s+const\s+defaults\s*=\s*\{/.exec(source); if (!start) return [];
  const all = /export\s+const\s+meta\s*=\s*\{[^}]*\bsays:\s*true\b/.test(source), counts = name => (all ? !STYLE.has(name) : CONTENT.has(name));
  const found = []; let depth = 1, quote = null, key = '', value = null;
  const close = () => { if (value !== null && counts(key.trim().replace(/^['"]|['"]$/g, ''))) { const v = value.trim(); if (v && !/^(''|""|``|\[\s*\]|null|undefined|false|'\{me\..*)$/.test(v)) found.push(key.trim().replace(/^['"]|['"]$/g, '')); } key = ''; value = null; };
  for (let i = start.index + start[0].length; i < source.length && depth > 0; i++) {
    const c = source[i];
    if (quote) { if (c === '\\') { value += c + source[++i]; continue; } if (c === quote) quote = null; }
    else if (c === '/' && source[i + 1] === '/') { i = source.indexOf('\n', i); if (i < 0) break; continue; }
    else if (c === "'" || c === '"' || c === '`') quote = c;
    else if ('{[('.includes(c)) depth++;
    else if ('}])'.includes(c)) { if (--depth === 0) { close(); break; } }
    else if (c === ',' && depth === 1) { close(); continue; }
    else if (c === ':' && depth === 1 && value === null) { value = ''; continue; }
    if (value === null) key += c; else value += c;
  }
  return found;
}

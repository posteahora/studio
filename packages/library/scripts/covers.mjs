// Which cards of the Library draw themselves, and so have a cover: a small still in packages/library/covers/<collection>/<id>.webp.
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(import.meta.dirname, '../covers');

/** The theme the shared pieces are drawn in on their own page (SHARED_PREVIEW_THEME in the web app's theme-view.tsx). */
const SHARED_IN = 'modern';

/**
 * Every cover there should be: {slug, id, theme, over, caption, look}. A page shows what is the collection's own. In a theme with
 * several looks a piece that is drawn in all of them has its cover in the first, and one more in each other look, `<id>@<look>`.
 */
export function coverItems(catalog) {
  return catalog.collections.filter((collection) => collection.manifest.retired !== true && !(collection.manifest.starter === true)).flatMap(({ slug, manifest, categories }) => {
    const looks = (Array.isArray(manifest.variants) ? manifest.variants : []).map((variant) => variant.id).slice(1);
    const found = new Map();
    for (const category of categories) {
      for (const item of category.items) {
        const caption = category.id === 'captions';
        const id = caption ? `captions/${item.id}` : item.ref;
        // A piece with a clip or a picture of its own shows that.
        if (!id || (!caption && (item.asset || !/^[a-z0-9]+\/[a-z0-9-]+$/.test(id))) || found.has(id)) continue;
        const cover = { slug, id, theme: slug === 'shared' ? SHARED_IN : slug, over: item.extra?.over === true, caption, ...(caption ? { style: item.id } : { piece: id }) };
        found.set(id, cover);
        if (!caption && !item.extra?.variant) for (const look of looks) found.set(`${id}@${look}`, { ...cover, id: `${id}@${look}`, look });
      }
    }
    return [...found.values()];
  });
}

/** The covers a collection has: the ids, as in coverItems. Regular files only: a link could lead out of the folder. */
export function coversOf(slug) {
  const root = join(dir, slug);
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory())
    .flatMap((category) => readdirSync(join(root, category.name), { withFileTypes: true }).filter((file) => file.isFile() && file.name.endsWith('.webp')).map((file) => `${category.name}/${file.name.slice(0, -5)}`))
    .sort();
}

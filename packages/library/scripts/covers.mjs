// Which cards of the Library draw themselves, and so have a cover: a small still in packages/library/covers/<collection>/<id>.webp.
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(import.meta.dirname, '../covers');

/** The theme the shared pieces are drawn in on their own page (SHARED_PREVIEW_THEME in the web app's theme-view.tsx). */
const SHARED_IN = 'modern';

/**
 * Every cover there should be: {slug, id, theme, over, caption}. A theme's page shows its own pieces and the shared ones in the
 * theme's colours, so both have covers of its own. The shared captions look the same everywhere, and have one, in "shared".
 */
export function coverItems(catalog) {
  const shared = catalog.collections.find((collection) => collection.slug === 'shared');
  return catalog.collections.filter((collection) => collection.manifest.retired !== true && !(collection.manifest.starter === true)).flatMap((collection) => {
    const { slug, kind, manifest } = collection;
    const alone = Array.isArray(manifest.standsAlone) && manifest.standsAlone.includes('overlays');
    const worn = kind === 'theme' ? shared.categories.filter(({ id }) => id === 'moments' || (id === 'overlays' && !alone)) : [];
    const found = new Map();
    for (const category of [...collection.categories, ...worn]) {
      for (const item of category.items) {
        const caption = category.id === 'captions';
        const id = caption ? `captions/${item.id}` : item.ref;
        // A piece with a clip or a picture of its own shows that.
        if (!id || (!caption && (item.asset || !/^[a-z0-9]+\/[a-z0-9-]+$/.test(id))) || found.has(id)) continue;
        found.set(id, { slug, id, theme: slug === 'shared' ? SHARED_IN : slug, over: item.extra?.over === true, caption, ...(caption ? { id, style: item.id } : {}) });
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

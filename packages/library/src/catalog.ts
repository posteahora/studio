import raw from './catalog.gen.json' with { type: 'json' };
import type { Catalog, Collection } from './types';

/** The built-in library, generated from the open-source repo by `npm run library:build`. */
export const builtinCatalog = raw as unknown as Catalog;

export interface CatalogIndex {
  catalog: Catalog;
  /** What a user can choose from: a retired theme (`"retired": true` in its theme.json) is left out. */
  all(): Collection[];
  /** Any of them by name, a retired theme too: the videos made in it still open and play. */
  get(slug: string): Collection | undefined;
}

export function indexCatalog(catalog: Catalog): CatalogIndex {
  const bySlug = new Map(catalog.collections.map((collection) => [collection.slug, collection]));
  const listed = catalog.collections.filter((collection) => collection.manifest.retired !== true);
  return { catalog, all: () => listed, get: (slug) => bySlug.get(slug) };
}

import type { LibraryItem, Template, ThemeDetail, ThemeSummary } from '@contentskills/api-schema';
import {
  resolveCustomTheme,
  validateCustomTheme,
  type CatalogIndex,
  type Collection,
  type CustomTheme,
  type LibraryCategory,
  type ThemeManifest,
} from '@contentskills/library';
import type { ThemeStore } from './theme-store';

export const MAX_CUSTOM_THEMES = 50;

type CategorySummary = ThemeDetail['categories'][number];

type SkillSummary = { id: string; kind: 'writing' | 'video' | 'local'; ported: boolean; description: string; argumentHint: string | null };

export type ThemeWriteResult =
  | { t: 'ok'; theme: ThemeDetail }
  | { t: 'invalid'; issues: string[] }
  | { t: 'slug_taken' }
  | { t: 'limit_reached' }
  | { t: 'not_found' }
  | { t: 'builtin' };

export interface LibraryService {
  listThemes(userId: string): Promise<ThemeSummary[]>;
  listTemplates(): Template[];
  listSkills(): SkillSummary[];
  getSkill(id: string): (SkillSummary & { body: string; files: { path: string; bytes: number }[] }) | null;
  getSkillFile(id: string, path: string): { path: string; text: string } | null;
  getTheme(userId: string, slug: string): Promise<ThemeDetail | null>;
  /** `look` (one of the theme's "variants") leaves out what is made for its other looks, and gives the stills in that one. */
  listItems(userId: string, slug: string, category: string, filter?: { search?: string; look?: string }): Promise<{ t: 'ok'; category: CategorySummary; items: LibraryItem[] } | { t: 'not_found' } | { t: 'no_look'; looks: string[] }>;
  createTheme(userId: string, input: { slug: string; extends: string; title: string; summary?: string | null; manifest?: ThemeManifest }): Promise<ThemeWriteResult>;
  updateTheme(userId: string, slug: string, changes: { title?: string; summary?: string | null; manifest?: ThemeManifest }): Promise<ThemeWriteResult>;
  deleteTheme(userId: string, slug: string): Promise<'ok' | 'not_found' | 'builtin'>;
  /** Themes as this user sees them, by the name a storyboard uses. */
  themesFor(userId: string): Promise<(slug: string) => Collection | undefined>;
}

const categorySummary = (category: LibraryCategory): CategorySummary => ({
  id: category.id,
  title: category.title,
  summary: category.summary,
  usage: category.usage,
  groups: category.groups,
  count: category.items.length,
});

const hosted = (asset: string, assetsUrl: string) => `${assetsUrl.replace(/\/+$/, '')}/${asset.split('/').map(encodeURIComponent).join('/')}`;

/** The looks a theme is drawn in (theme.json "variants"), the one it starts with first; none for a theme with one look. */
type Look = { id: string; title: string; description?: string; specimen?: string };
const looksOf = (collection: Collection): Look[] => (Array.isArray(collection.manifest.variants) ? (collection.manifest.variants as Look[]) : []);

/** Whether an item goes with a look: one made for a single look says which ("variant"), a font may suit several ("variants"). */
const inLook = ({ extra }: { extra?: Record<string, unknown> }, look: string): boolean =>
  (!extra?.variant || extra.variant === look) && (!Array.isArray(extra?.variants) || extra.variants.includes(look));

/** A picture of the theme at work; for a kit or the shared pieces, the first clip or picture they have. */
const previewOf = (collection: Collection, assetsUrl: string | null | undefined): string | null => {
  if (!assetsUrl) return null;
  const asset = collection.thumb ?? collection.categories.flatMap((category) => category.items).find((item) => item.asset && /\.(mp4|webm|jpe?g|png|webp)$/i.test(item.asset))?.asset;
  return asset ? hosted(asset, assetsUrl) : null;
};

const summary = (collection: Collection, source: ThemeSummary['source'], assetsUrl?: string | null): ThemeSummary => ({
  previewUrl: previewOf(collection, assetsUrl),
  clipUrl: collection.clip && assetsUrl ? hosted(collection.clip, assetsUrl) : null,
  slug: collection.slug,
  kind: collection.kind,
  source,
  title: collection.title,
  summary: collection.summary,
  extends: collection.extends,
  colors: collection.manifest.colors ?? {},
  recolorable: collection.recolorable,
  categories: collection.categories.map(({ id, title, items }) => ({ id, title, count: items.length })),
});

const detail = (collection: Collection, own: CustomTheme | null, looks: ThemeDetail['looks']): ThemeDetail => ({
  slug: collection.slug,
  kind: collection.kind,
  source: own ? 'custom' : 'builtin',
  title: collection.title,
  summary: collection.summary,
  extends: collection.extends,
  manifest: collection.manifest,
  overrides: own ? own.manifest : null,
  rules: collection.rules,
  categories: collection.categories.map(categorySummary),
  looks,
});

/**
 * The library a user sees: the built-in catalog that ships with the code, plus
 * their own themes from the database, resolved against the theme each extends.
 */
export function makeLibraryService(deps: {
  catalog: CatalogIndex;
  store: ThemeStore;
  /** Where the library's files are hosted; previews are omitted without it. */
  assetsUrl?: string;
}): LibraryService {
  const { catalog, store } = deps;
  const assetsUrl = deps.assetsUrl?.replace(/\/+$/, '');

  /** A custom theme whose parent has since left the catalog cannot be shown. */
  const resolve = (theme: CustomTheme): Collection | null => {
    const base = catalog.get(theme.extends);
    return base ? resolveCustomTheme(theme, base) : null;
  };

  /**
   * A theme as it is offered: what is its own (and its parent's, for a theme built on another), and nothing else. What goes
   * with every theme is the "shared" collection's, on a page of its own; a storyboard in any theme may still name it.
   */
  const asShown = (collection: Collection): Collection =>
    // A category whose every item has left the menu has nothing to show.
    collection.kind === 'theme' ? { ...collection, categories: collection.categories.filter((category) => category.items.length > 0 || category.retired.length === 0) } : collection;

  /**
   * The still of a card, in the look asked for when it has one in that look (`<category>/<id>@<look>`). A theme of the
   * user's own has other colours than the theme it extends, so its cards draw themselves.
   */
  const covers = new Map(catalog.all().map(({ slug, covers: ids }) => [slug, new Set(ids)]));
  const coverOf = ({ collection, own }: { collection: Collection; own: CustomTheme | null }, category: string, item: { id: string; ref: string | null }, look?: string): string | null => {
    const id = category === 'captions' ? `captions/${item.id}` : item.ref;
    const has = own ? undefined : covers.get(collection.slug);
    const still = id && [`${id}@${look}`, id].find((name) => has?.has(name));
    return assetsUrl && still ? hosted(`_covers/${collection.slug}/${still}.webp`, assetsUrl) : null;
  };

  const shown = (collection: Collection, own: CustomTheme | null): ThemeDetail =>
    detail(
      collection,
      own,
      looksOf(collection).map(({ id, title, description, specimen: piece }) => {
        const specimen = piece ?? (typeof collection.manifest.specimen === 'string' ? collection.manifest.specimen : null);
        return {
          id,
          title,
          description: description ?? null,
          specimen,
          coverUrl: specimen ? coverOf({ collection, own }, specimen.split('/')[0]!, { id: specimen, ref: specimen }, id) : null,
          counts: Object.fromEntries(collection.categories.map((category) => [category.id, category.items.filter((item) => inLook(item, id)).length])),
        };
      }),
    );

  const find = async (userId: string, slug: string): Promise<{ collection: Collection; own: CustomTheme | null } | null> => {
    const builtin = catalog.get(slug);
    if (builtin) return { collection: asShown(builtin), own: null };
    const own = await store.get(userId, slug);
    const collection = own && resolve(own);
    return own && collection ? { collection: asShown(collection), own } : null;
  };

  return {
    listSkills: () => catalog.catalog.skills.map(({ id, kind, ported, description, argumentHint }) => ({ id, kind, ported: ported === true, description, argumentHint })),
    getSkill: (id) => {
      const skill = catalog.catalog.skills.find((candidate) => candidate.id === id);
      if (!skill) return null;
      const { id: skillId, kind, ported, description, argumentHint, body, files } = skill;
      return { id: skillId, kind, ported: ported === true, description, argumentHint, body, files: files.map((file) => ({ path: file.path, bytes: Buffer.byteLength(file.text) })) };
    },
    getSkillFile: (id, path) => catalog.catalog.skills.find((skill) => skill.id === id)?.files.find((file) => file.path === path) ?? null,
    listTemplates: () => catalog.catalog.templates.map(({ id, title, kind, summary, inputs, example, readme }) => ({ id, title, kind, summary, inputs, example, readme })),

    async listThemes(userId) {
      const own = (await store.list(userId)).flatMap((theme) => {
        const collection = resolve(theme);
        return collection ? [summary(collection, 'custom', assetsUrl)] : [];
      });
      return [...own, ...catalog.all().map((collection) => summary(collection, 'builtin', assetsUrl))];
    },

    async getTheme(userId, slug) {
      const found = await find(userId, slug);
      return found ? shown(found.collection, found.own) : null;
    },

    async listItems(userId, slug, categoryId, { search, look } = {}) {
      const found = await find(userId, slug);
      const whole = found?.collection.categories.find((candidate) => candidate.id === categoryId);
      if (!found || !whole) return { t: 'not_found' };
      const looks = looksOf(found.collection).map(({ id }) => id);
      if (look && !looks.includes(look)) return { t: 'no_look', looks };
      const worn = look ? whole.items.filter((item) => inLook(item, look)) : whole.items;
      const category = look ? { ...whole, items: worn, groups: whole.groups.filter((group) => worn.some((item) => item.group === group)) } : whole;
      const needle = search?.trim().toLowerCase();
      const items = category.items
        .filter((item) => !needle || [item.id, item.name, item.group, item.description].some((text) => text?.toLowerCase().includes(needle)))
        .map(({ asset, ...item }) => ({
          ...item,
          previewUrl: asset && assetsUrl ? hosted(asset, assetsUrl) : null,
          coverUrl: asset ? null : coverOf(found, categoryId, item, look),
        }));
      return { t: 'ok', category: categorySummary(category), items };
    },

    async createTheme(userId, input) {
      const theme: CustomTheme = {
        slug: input.slug,
        extends: input.extends,
        title: input.title.trim(),
        summary: input.summary?.trim() || null,
        manifest: input.manifest ?? {},
      };
      const issues = validateCustomTheme(theme, catalog);
      if (issues.length > 0) return { t: 'invalid', issues };
      if ((await store.list(userId)).length >= MAX_CUSTOM_THEMES) return { t: 'limit_reached' };
      if (!(await store.insert(userId, theme))) return { t: 'slug_taken' };
      return { t: 'ok', theme: shown(resolveCustomTheme(theme, catalog.get(theme.extends)!), theme) };
    },

    async updateTheme(userId, slug, changes) {
      if (catalog.get(slug)) return { t: 'builtin' };
      const current = await store.get(userId, slug);
      if (!current) return { t: 'not_found' };
      const next: CustomTheme = {
        ...current,
        ...(changes.title !== undefined ? { title: changes.title.trim() } : {}),
        ...(changes.summary !== undefined ? { summary: changes.summary?.trim() || null } : {}),
        ...(changes.manifest !== undefined ? { manifest: changes.manifest } : {}),
      };
      const issues = validateCustomTheme(next, catalog);
      if (issues.length > 0) return { t: 'invalid', issues };
      const saved = await store.update(userId, slug, { title: next.title, summary: next.summary, manifest: next.manifest });
      if (!saved) return { t: 'not_found' };
      return { t: 'ok', theme: shown(resolveCustomTheme(saved, catalog.get(saved.extends)!), saved) };
    },

    async deleteTheme(userId, slug) {
      if (catalog.get(slug)) return 'builtin';
      return (await store.delete(userId, slug)) ? 'ok' : 'not_found';
    },

    async themesFor(userId) {
      const own = new Map<string, Collection>();
      for (const theme of await store.list(userId)) {
        const collection = resolve(theme);
        if (collection) own.set(theme.slug, collection);
      }
      return (slug) => catalog.get(slug) ?? own.get(slug);
    },
  };
}

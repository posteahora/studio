import { builtinCatalog } from '@contentskills/library';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { sign, startHarness, USER_A, USER_B, type Harness } from './harness';

let h: Harness;
let api: Harness['api'];
let userA: string;
let userB: string;

beforeAll(async () => {
  h = await startHarness();
  api = h.api;
  userA = await sign(USER_A);
  userB = await sign(USER_B);
});

afterAll(() => h.close());

const brand = {
  slug: 'my-brand',
  extends: 'glass',
  title: 'My brand',
  manifest: { colors: { azure: '#FF0066' }, look: { accent: '#FF0066' } },
};

describe('library: built-in', () => {
  it('needs a signed-in user', async () => {
    h.as(null);
    expect((await api.library.listThemes()).status).toBe(401);
  });

  it('lists every built-in theme, kit and the shared collection', async () => {
    h.as(userA);
    const result = await api.library.listThemes();
    if (!result.ok) throw new Error(result.error.message);
    const themes = result.data.themes;
    expect(themes.filter((theme) => theme.kind === 'theme')).toHaveLength(builtinCatalog.collections.filter((theme) => theme.kind === 'theme' && !theme.manifest.retired).length);
    // A retired theme is offered to nobody, and still opens for the videos made in it.
    expect(themes.some((theme) => theme.slug === 'minimal')).toBe(false);
    expect((await api.library.getTheme({ params: { slug: 'minimal' } })).ok).toBe(true);
    expect(themes.map((theme) => theme.slug)).toEqual(expect.arrayContaining(['modern', 'blank', 'ui/claude', 'shared']));
    expect(themes.every((theme) => theme.source === 'builtin')).toBe(true);
  });

  it('returns a theme with its settings and categories, including slugs with a slash', async () => {
    h.as(userA);
    const glass = await api.library.getTheme({ params: { slug: 'glass' } });
    expect(glass).toMatchObject({ ok: true, data: { slug: 'glass', extends: 'fashion', source: 'builtin', overrides: null } });

    const kit = await api.library.getTheme({ params: { slug: 'ui/claude' } });
    expect(kit).toMatchObject({ ok: true, data: { slug: 'ui/claude', kind: 'kit' } });

    expect((await api.library.getTheme({ params: { slug: 'nope' } })).status).toBe(404);
  });

  it('opens every built-in theme, kit and the shared collection, and each of their categories', async () => {
    h.as(userA);
    const listed = await api.library.listThemes();
    if (!listed.ok) throw new Error(listed.error.message);
    expect(listed.data.themes.length).toBeGreaterThanOrEqual(24);
    for (const theme of listed.data.themes) {
      const opened = await api.library.getTheme({ params: { slug: theme.slug } });
      expect(opened.status, theme.slug).toBe(200);
      if (!opened.ok) continue;
      for (const category of opened.data.categories) {
        expect((await api.library.listItems({ params: { slug: theme.slug, category: category.id }, query: {} })).status, `${theme.slug}/${category.id}`).toBe(200);
      }
    }
  });

  it('lists in a theme only what is its own, in every theme and every category', async () => {
    h.as(userA);
    const made = await api.library.createTheme({ body: { slug: 'my-cut', title: 'My cut', summary: null, extends: 'modern', manifest: {} } });
    if (!made.ok) throw new Error(made.error.message);
    const ownOf = (slug: string) => builtinCatalog.collections.find((collection) => collection.slug === slug)!;
    for (const [slug, source] of [...builtinCatalog.collections.filter(({ kind }) => kind === 'theme').map(({ slug }) => [slug, slug] as const), ['my-cut', 'modern'] as const]) {
      const theme = await api.library.getTheme({ params: { slug } });
      if (!theme.ok) throw new Error(theme.error.message);
      const own = ownOf(source).categories;
      for (const category of theme.data.categories) {
        const list = await api.library.listItems({ params: { slug, category: category.id }, query: {} });
        if (!list.ok) throw new Error(list.error.message);
        expect(list.data.items.map(({ id }) => id), `${slug}/${category.id}`).toEqual(own.find(({ id }) => id === category.id)?.items.map(({ id }) => id));
        expect(category.count, `${slug}/${category.id}`).toBe(list.data.items.length);
      }
      // What is left out is only what has nothing to show.
      expect(own.filter(({ id, items }) => items.length > 0 && !theme.data.categories.some((category) => category.id === id)), slug).toEqual([]);
    }
    expect((await api.library.deleteTheme({ params: { slug: 'my-cut' } })).ok).toBe(true);
    // What goes with every theme is on a page of its own.
    const shared = await api.library.getTheme({ params: { slug: 'shared' } });
    expect(shared.ok && shared.data.categories.filter(({ count }) => count > 0).map(({ id }) => id)).toEqual(expect.arrayContaining(['captions', 'moments', 'overlays', 'sfx', 'voiceover']));
    // The older scripted effects are off the menu there too.
    const old = await api.library.listItems({ params: { slug: 'shared', category: 'signature' }, query: {} });
    expect(old.ok && old.data.items).toEqual([]);
  });

  it('lists one look of a theme: what is made for it or for all of them, with the stills in it', async () => {
    h.as(userA);
    const list = async (slug: string, category: string, look?: string) => {
      const found = await api.library.listItems({ params: { slug, category }, query: look ? { look } : {} });
      if (!found.ok) throw new Error(found.error.message);
      return found.data;
    };
    const novel = await list('inked', 'captions', 'novel');
    expect(novel.items).toHaveLength(5);
    expect(novel.items.every((item) => item.extra?.variant === 'novel')).toBe(true);
    expect(novel.category).toMatchObject({ count: 5, groups: ['Graphic novel'] });
    // A font may suit several looks, or all of them.
    const fonts = (await list('inked', 'fonts', 'half')).items;
    expect(fonts.some((item) => Array.isArray(item.extra?.variants))).toBe(true);
    expect(fonts.every((item) => !Array.isArray(item.extra?.variants) || item.extra.variants.includes('half'))).toBe(true);
    // A piece drawn in every look is in each of them, with a still of its own.
    const all = (await list('inked', 'overlays')).items;
    const half = (await list('inked', 'overlays', 'half')).items;
    expect(half.map(({ id }) => id)).toEqual(all.map(({ id }) => id));
    expect(half[0]!.coverUrl).toBe(all[0]!.coverUrl!.replace('.webp', '%40half.webp'));
    expect((await list('inked', 'overlays', 'cover')).items[0]!.coverUrl).toBe(all[0]!.coverUrl);

    // The theme says what each look has, as its list does, and shows its picture.
    const inked = await api.library.getTheme({ params: { slug: 'inked' } });
    if (!inked.ok) throw new Error(inked.error.message);
    expect(inked.data.looks.map(({ id }) => id)).toEqual(['cover', 'novel', 'half']);
    for (const look of inked.data.looks) {
      for (const { id } of inked.data.categories) expect(look.counts[id], `${look.id}/${id}`).toBe((await list('inked', id, look.id)).items.length);
      expect(look.coverUrl).toContain(look.id === 'cover' ? 'cover-page.webp' : `cover-page%40${look.id}.webp`);
    }
    const manga = await api.library.getTheme({ params: { slug: 'manga' } });
    expect(manga.ok && manga.data.looks).toEqual([]);

    const wrong = await api.library.listItems({ params: { slug: 'inked', category: 'captions' }, query: { look: 'quest' } });
    expect(wrong).toMatchObject({ ok: false, status: 422 });
    expect(!wrong.ok && wrong.error.message).toContain('cover, novel, half');
    expect((await api.library.listItems({ params: { slug: 'modern', category: 'captions' }, query: { look: 'quest' } })).status).toBe(422);
  });

  it('lists and searches the items of a category, with hosted preview links', async () => {
    h.as(userA);
    const effects = await api.library.listItems({ params: { slug: 'modern', category: 'effects' }, query: {} });
    if (!effects.ok) throw new Error(effects.error.message);
    expect(effects.data.items).toHaveLength(effects.data.category.count);
    expect(effects.data.items[0]?.previewUrl).toBe('https://assets.test/library/themes/modern/effects/clips/grade_clean.mp4');

    const sounds = await api.library.listItems({ params: { slug: 'shared', category: 'sfx' }, query: { search: 'whoosh' } });
    if (!sounds.ok) throw new Error(sounds.error.message);
    expect(sounds.data.items.map((item) => item.id).sort()).toEqual(['whoosh', 'whoosh_fast', 'whoosh_low']);

    // A theme lists its own sounds and no shared one.
    const own = await api.library.listItems({ params: { slug: 'game', category: 'sfx' }, query: {} });
    if (!own.ok) throw new Error(own.error.message);
    expect(own.data.items.filter((item) => item.id === 'whoosh').map((item) => item.previewUrl)).toEqual(['https://assets.test/library/themes/game/sfx/whoosh.wav']);
    expect(own.data.items.some((item) => item.id === 'explosion')).toBe(false);

    const missing = await api.library.listItems({ params: { slug: 'modern', category: 'nope' }, query: {} });
    expect(missing.status).toBe(404);
  });

  it('gives each card its still, and none in a theme with colours of its own', async () => {
    h.as(userA);
    const made = await api.library.createTheme({ body: { slug: 'my-nordic', extends: 'nordic', title: 'My Nordic', manifest: { colors: { ink: '#123456' } } } });
    if (!made.ok) throw new Error(made.error.message);
    const cover = async (slug: string, category: string, id: string) => {
      const list = await api.library.listItems({ params: { slug, category }, query: {} });
      if (!list.ok) throw new Error(list.error.message);
      const item = list.data.items.find((entry) => entry.id === id);
      if (!item) throw new Error(`${slug} has no ${id}`);
      return item.coverUrl;
    };
    const at = 'https://assets.test/library/_covers';
    expect(await cover('nordic', 'overlays', 'price-tag')).toBe(`${at}/nordic/overlays/price-tag.webp`);
    expect(await cover('my-nordic', 'overlays', 'price-tag')).toBeNull();
    expect(await cover('shared', 'captions', 'magazine')).toBe(`${at}/shared/captions/magazine.webp`);
    // An effect has a clip.
    const effects = await api.library.listItems({ params: { slug: 'nordic', category: 'effects' }, query: {} });
    if (!effects.ok) throw new Error(effects.error.message);
    expect(effects.data.items[0]).toMatchObject({ coverUrl: null, previewUrl: expect.stringMatching(/\.mp4$/) });
    expect((await api.library.deleteTheme({ params: { slug: 'my-nordic' } })).ok).toBe(true);
  });
});

describe('library: custom themes', () => {
  it('creates a theme over a built-in one and shows it resolved', async () => {
    h.as(userA);
    const created = await api.library.createTheme({ body: brand });
    if (!created.ok) throw new Error(created.error.message);
    expect(created.data).toMatchObject({ slug: 'my-brand', source: 'custom', extends: 'glass', overrides: brand.manifest });
    // Changed settings win; untouched ones come from the parent.
    expect(created.data.manifest.colors).toMatchObject({ azure: '#FF0066', mint: '#6FE3C4' });

    // It carries the parent's pieces, so a storyboard can use them under its own name.
    const items = await api.library.listItems({ params: { slug: 'my-brand', category: 'overlays' }, query: {} });
    const parent = await api.library.listItems({ params: { slug: 'glass', category: 'overlays' }, query: {} });
    if (!items.ok || !parent.ok) throw new Error('listing failed');
    expect(items.data.items.length).toBe(parent.data.items.length);

    const listed = await api.library.listThemes();
    if (!listed.ok) throw new Error(listed.error.message);
    expect(listed.data.themes[0]).toMatchObject({ slug: 'my-brand', source: 'custom' });
  });

  it('refuses a duplicate id, a built-in id and invalid settings, saying why', async () => {
    h.as(userA);
    expect(await api.library.createTheme({ body: brand })).toMatchObject({ status: 409, error: { code: 'theme_slug_taken' } });
    expect(await api.library.createTheme({ body: { ...brand, slug: 'glass' } })).toMatchObject({ status: 422, error: { code: 'theme_invalid' } });
    const bad = await api.library.createTheme({ body: { ...brand, slug: 'other', manifest: { colors: { accent: 'red' } } } });
    expect(bad).toMatchObject({ status: 422 });
    expect(!bad.ok && bad.error.message).toContain('hex colour');
  });

  it('keeps one user’s themes invisible and untouchable to another', async () => {
    h.as(userB);
    const listed = await api.library.listThemes();
    if (!listed.ok) throw new Error(listed.error.message);
    expect(listed.data.themes.some((theme) => theme.slug === 'my-brand')).toBe(false);
    expect((await api.library.getTheme({ params: { slug: 'my-brand' } })).status).toBe(404);
    expect((await api.library.listItems({ params: { slug: 'my-brand', category: 'captions' }, query: {} })).status).toBe(404);
    expect((await api.library.listItems({ params: { slug: 'my-brand', category: 'captions' }, query: { look: 'cover' } })).status).toBe(404);
    expect((await api.library.updateTheme({ params: { slug: 'my-brand' }, body: { title: 'Mine now' } })).status).toBe(404);
    expect((await api.library.deleteTheme({ params: { slug: 'my-brand' } })).status).toBe(404);
    // The same id is free for the other user.
    expect((await api.library.createTheme({ body: brand })).ok).toBe(true);
  });

  it('updates and deletes own themes, and never built-in ones', async () => {
    h.as(userA);
    const updated = await api.library.updateTheme({
      params: { slug: 'my-brand' },
      body: { title: 'Brand 2', manifest: { colors: { azure: '#00AA55' } } },
    });
    if (!updated.ok) throw new Error(updated.error.message);
    expect(updated.data.title).toBe('Brand 2');
    expect(updated.data.overrides).toEqual({ colors: { azure: '#00AA55' } });
    expect(updated.data.manifest.look).toMatchObject({ accent: '#3D7BFF' });

    const invalid = await api.library.updateTheme({ params: { slug: 'my-brand' }, body: { manifest: { look: { headWeight: 12 } } } });
    expect(invalid.status).toBe(422);

    expect(await api.library.updateTheme({ params: { slug: 'glass' }, body: { title: 'x' } })).toMatchObject({ status: 403, error: { code: 'theme_builtin' } });
    expect((await api.library.deleteTheme({ params: { slug: 'glass' } })).status).toBe(403);

    expect(await api.library.deleteTheme({ params: { slug: 'my-brand' } })).toMatchObject({ ok: true, data: { deleted: true } });
    expect((await api.library.getTheme({ params: { slug: 'my-brand' } })).status).toBe(404);
  });
});

describe('library: seeing your own themes drawn live', () => {
  it('hands a signed-in browser a link to the preview service that names its user, and nothing to a stranger', async () => {
    h.as(userA);
    const link = await api.library.previewLink();
    expect(link.ok && link.data.url).toMatch(/^http:\/\/preview\.test\/library-start\?token=/);
    h.as(userB);
    const other = await api.library.previewLink();
    // Each user's link carries their own identity.
    expect(other.ok && link.ok && other.data.url !== link.data.url).toBe(true);
    h.as('');
    expect((await api.library.previewLink()).status).toBe(401);
  });
});

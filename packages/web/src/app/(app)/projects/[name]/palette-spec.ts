import { HEX, ROLES, type Palette } from '@contentskills/engine/palette';

/** What a storyboard's "palette" says: the id of one of the theme's sets, or four colours of the user's own. */
export type PaletteSpec = string | (Palette & { name?: string });

/**
 * A storyboard's "palette" as this page can use it. A storyboard is written by agents and shown even when the checker
 * has found something wrong with it, so anything that is not a choice of colours reads as none.
 */
export function readPaletteSpec(value: unknown): PaletteSpec | undefined {
  if (typeof value === 'string') return value;
  if (typeof value !== 'object' || value === null) return undefined;
  const given = value as Record<string, unknown>;
  if (!ROLES.every((role) => typeof given[role] === 'string' && HEX.test(given[role]))) return undefined;
  const { main, dark, light, second } = given as Palette;
  return { ...(typeof given.name === 'string' && given.name.trim() ? { name: given.name } : {}), main, dark, light, second };
}

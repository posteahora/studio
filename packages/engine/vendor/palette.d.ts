export type Role = 'main' | 'dark' | 'light' | 'second';
/** Four colours a video is drawn in, each as #RRGGBB. */
export type Palette = Record<Role, string>;
/** One of a theme's colour sets (theme.json "palettes"). */
export type ThemePalette = Palette & { id: string; title: string };

export const ROLES: Role[];
export const HEX: RegExp;
export const READABLE: number;
export function setsOf(palettes: unknown): ThemePalette[];
export function paletteProblem(spec: unknown, palettes: unknown, theme?: string): string | null;
export function paletteOf(spec: unknown, palettes: unknown): Palette | null;
export function contrast(a: string, b: string): number;
export function matchPalette(main: string): Palette;
export function isReadable(palette: Palette): boolean;
export function coloursOf(pixels: ArrayLike<number>, count?: number): string[];

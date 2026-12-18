import type { CSSProperties } from 'react';

/** Spacing steps, the same as the ones the pages were written with (xs 10, sm 12, md 16, lg 20, xl 32). */
const SPACE: Record<string, string> = { xs: '10px', sm: '12px', md: '16px', lg: '20px', xl: '32px' };
const FONT: Record<string, string> = { xs: '12px', sm: '14px', md: '16px', lg: '18px', xl: '20px' };
const RADIUS: Record<string, string> = { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '999px' };
/** Colour names map to the studio's tokens, so a page never names a colour of its own. */
const COLOR: Record<string, string> = {
  dimmed: 'var(--cs-muted)',
  red: 'var(--cs-danger)',
  green: 'var(--cs-green)',
  teal: 'var(--cs-green)',
  yellow: 'var(--cs-yellow)',
  orange: 'var(--cs-yellow)',
  blue: 'var(--cs-accent-text)',
  violet: 'var(--cs-accent-text)',
  gray: 'var(--cs-muted)',
  dark: 'var(--cs-ink)',
  white: '#fff',
};

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Space = Size | number | (string & {});
/** A size that changes at the 48em breakpoint: { base: '100%', sm: 280 }. */
export type Responsive = Space | { base?: Space; sm?: Space };

export const space = (value: Space | undefined) =>
  value === undefined ? undefined : typeof value === 'number' ? `${value}px` : (SPACE[value] ?? value);
export const fontSize = (value: Space | undefined) =>
  value === undefined ? undefined : typeof value === 'number' ? `${value}px` : (FONT[value] ?? value);
export const radius = (value: Space | undefined) =>
  value === undefined ? undefined : typeof value === 'number' ? `${value}px` : (RADIUS[value] ?? value);
export const color = (value: string | undefined) => (value === undefined ? undefined : (COLOR[value] ?? value));
const size = (value: Space | undefined) => (value === undefined ? undefined : typeof value === 'number' ? `${value}px` : value);

/** The style props every layout part takes: margins, paddings, sizes, text colour and type. */
export interface StyleProps {
  m?: Space; mt?: Space; mb?: Space; ml?: Space; mr?: Space; mx?: Space; my?: Space;
  p?: Space; pt?: Space; pb?: Space; pl?: Space; pr?: Space; px?: Space; py?: Space;
  w?: Responsive; h?: Space; maw?: Space; miw?: Space; mah?: Space; mih?: Space;
  c?: string; bg?: string; fz?: Space; fw?: number | string; ta?: CSSProperties['textAlign']; lh?: number | string;
  ff?: string;
  fs?: string;
  td?: string;
  /** Shown only from (or below) the 48em breakpoint. */
  visibleFrom?: 'sm';
  hiddenFrom?: 'sm';
  className?: string;
  style?: CSSProperties;
}

const KEYS = ['fs', 'td', 'visibleFrom', 'hiddenFrom', 'm', 'mt', 'mb', 'ml', 'mr', 'mx', 'my', 'p', 'pt', 'pb', 'pl', 'pr', 'px', 'py', 'w', 'h', 'maw', 'miw', 'mah', 'mih', 'c', 'bg', 'fz', 'fw', 'ta', 'lh', 'ff', 'style'] as const;

/** Splits the style props off, and turns them into one style object. */
export function splitStyle<T extends StyleProps>(props: T): [CSSProperties, Omit<T, (typeof KEYS)[number]>] {
  const { m, mt, mb, ml, mr, mx, my, p, pt, pb, pl, pr, px, py, w, h, maw, miw, mah, mih, c, bg, fz, fw, ta, lh, ff, fs, td, visibleFrom, hiddenFrom, style, ...rest } = props;
  const css: CSSProperties = {};
  const put = (key: keyof CSSProperties, value: unknown) => {
    if (value !== undefined) (css as Record<string, unknown>)[key] = value;
  };
  put('margin', space(m));
  put('marginInline', space(mx));
  put('marginBlock', space(my));
  put('marginTop', space(mt));
  put('marginBottom', space(mb));
  put('marginLeft', space(ml));
  put('marginRight', space(mr));
  put('padding', space(p));
  put('paddingInline', space(px));
  put('paddingBlock', space(py));
  put('paddingTop', space(pt));
  put('paddingBottom', space(pb));
  put('paddingLeft', space(pl));
  put('paddingRight', space(pr));
  const extra: (string | false | undefined)[] = [];
  if (w !== null && typeof w === 'object') {
    put('--w' as keyof CSSProperties, size(w.base) ?? 'auto');
    put('--w-sm' as keyof CSSProperties, size(w.sm ?? w.base) ?? 'auto');
    extra.push('ui-rw');
  } else put('width', size(w));
  put('fontStyle', fs);
  put('textDecoration', td);
  if (visibleFrom) extra.push('ui-visible-from-sm');
  if (hiddenFrom) extra.push('ui-hidden-from-sm');
  if (extra.length) (rest as { className?: string }).className = cx((rest as { className?: string }).className, ...extra);
  put('height', size(h));
  put('maxWidth', size(maw));
  put('minWidth', size(miw));
  put('maxHeight', size(mah));
  put('minHeight', size(mih));
  put('color', color(c));
  put('background', color(bg));
  put('fontSize', fontSize(fz));
  put('fontWeight', fw);
  put('textAlign', ta);
  put('lineHeight', lh);
  put('fontFamily', ff === 'monospace' ? 'var(--cs-mono)' : ff);
  return [{ ...css, ...style }, rest];
}

export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(' ') || undefined;

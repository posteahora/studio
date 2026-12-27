/** One of the looks of a theme (theme.json "variants"). */
export type ThemeVariant = { id: string; title?: string; description?: string };

export function variantsOf(variants: unknown): ThemeVariant[];
export function variantOf(spec: unknown, variants: unknown): string | null;
export function variantProblem(spec: unknown, variants: unknown, theme?: string): string | null;
export function captionVariantProblems(storyboard: Record<string, unknown>, styles: { id: string; variant?: unknown }[], variants: unknown, theme?: string): string[];
export function namedVariantProblems(storyboard: Record<string, unknown>, list: 'transitions' | 'effects', items: { id: string; group?: string; variant?: unknown }[], variants: unknown, theme?: string): string[];

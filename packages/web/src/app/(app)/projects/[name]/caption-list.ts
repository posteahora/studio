'use client';

import type { ThemeDetail } from '@contentskills/api-schema';
import { useQuery } from '@tanstack/react-query';
import { itemsQuery } from '@/lib/queries/library';
import { stylesFor } from './caption-pick';

/**
 * The caption styles to choose from for a video: its theme's own, in the look it wears. The shared ones stand in only
 * where the theme has none that can draw these words (a theme made from scratch, an old one, a script its fonts lack).
 * `theme` is undefined until it has loaded.
 */
export function useCaptionList({ theme, look, words, worn, enabled = true }: { theme: ThemeDetail | undefined; look: string | null; words: string; /** The style the video has now: it may be a shared one. */ worn: string | null; enabled?: boolean }) {
  const has = Boolean(theme?.categories.some(({ id }) => id === 'captions'));
  const own = useQuery({ ...itemsQuery(theme?.slug ?? '', 'captions', ''), placeholderData: undefined, enabled: enabled && has });
  const listed = own.data?.items ?? [];
  const fitting = stylesFor(listed, look, words);
  const settled = theme !== undefined && (!has || own.isSuccess);
  const shared = useQuery({ ...itemsQuery('shared', 'captions', ''), enabled: enabled && settled && (fitting.length === 0 || (worn !== null && !listed.some(({ id }) => id === worn))) });
  const standIn = settled && fitting.length === 0;
  const parts = [...(has ? [own] : []), ...(standIn ? [shared] : [])];
  return {
    items: standIn ? stylesFor(shared.data?.items ?? [], null, words) : fitting,
    /** The style of that name, offered here or not. */
    named: (id: string | null) => [...listed, ...(shared.data?.items ?? [])].find((item) => item.id === id),
    isPending: !settled ? !own.isError : standIn && shared.isPending,
    isError: parts.some((part) => part.isError),
    error: parts.find((part) => part.error)?.error ?? null,
    refetch: () => parts.forEach((part) => part.isError && void part.refetch()),
  };
}

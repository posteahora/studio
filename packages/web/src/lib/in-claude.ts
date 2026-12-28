import { useSyncExternalStore } from 'react';

const never = () => () => undefined;

/**
 * Whether the page is open in the Claude app's own browser, beside the chat. There the screens are the ones made for a
 * narrow panel, and what is for Claude goes into the chat on the left. False while the server draws the page.
 */
export const useInClaude = () =>
  useSyncExternalStore(
    never,
    () => /\bClaude\/\d/.test(navigator.userAgent),
    () => false,
  );

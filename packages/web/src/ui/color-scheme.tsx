'use client';

import { useCallback, useSyncExternalStore } from 'react';

/** Light, dark, or follow the system. Kept in localStorage, applied as data-theme on <html> before the first paint. */
export type Scheme = 'light' | 'dark' | 'auto';
const KEY = 'cs-color-scheme';

/** Runs in <head>, before React: no flash of the wrong theme. */
export const COLOR_SCHEME_SCRIPT = `(function(){try{var s=localStorage.getItem('${KEY}')||'auto';var d=s==='dark'||(s==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');document.documentElement.setAttribute('data-scheme',s);}catch(e){}})();`;

function stored(): Scheme {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : 'auto';
  } catch {
    return 'auto';
  }
}
function apply(scheme: Scheme) {
  const dark = scheme === 'dark' || (scheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-scheme', scheme);
}
function subscribe(notify: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onMedia = () => {
    if (stored() === 'auto') apply('auto');
    notify();
  };
  media.addEventListener('change', onMedia);
  window.addEventListener('cs-color-scheme', notify);
  window.addEventListener('storage', notify);
  return () => {
    media.removeEventListener('change', onMedia);
    window.removeEventListener('cs-color-scheme', notify);
    window.removeEventListener('storage', notify);
  };
}

export function useColorScheme() {
  const scheme = useSyncExternalStore(subscribe, stored, () => 'auto' as Scheme);
  const computed = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'),
    () => 'light' as const,
  );
  const setColorScheme = useCallback((next: Scheme) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: the choice lasts until the page closes */
    }
    apply(next);
    window.dispatchEvent(new Event('cs-color-scheme'));
  }, []);
  return { colorScheme: scheme, computedColorScheme: computed, setColorScheme };
}

'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

export function useDisclosure(initial = false, handlers?: { onOpen?: () => void; onClose?: () => void }) {
  const [opened, setOpened] = useState(initial);
  const open = useCallback(() => {
    setOpened(true);
    handlers?.onOpen?.();
  }, [handlers]);
  const close = useCallback(() => {
    setOpened(false);
    handlers?.onClose?.();
  }, [handlers]);
  const toggle = useCallback(() => setOpened((value) => !value), []);
  return [opened, { open, close, toggle }] as const;
}

/** A value kept in localStorage under `key`, the same in every tab. */
export function useLocalStorage<T>({ key, defaultValue }: { key: string; defaultValue: T }) {
  const read = useCallback(() => {
    if (typeof window === 'undefined') return JSON.stringify(defaultValue);
    return window.localStorage.getItem(key) ?? JSON.stringify(defaultValue);
  }, [key, defaultValue]);
  const raw = useSyncExternalStore(
    (notify) => {
      const on = (event: StorageEvent | Event) => (!('key' in event) || (event as StorageEvent).key === key || (event as StorageEvent).key === null) && notify();
      window.addEventListener('storage', on);
      window.addEventListener('cs-local-storage', on);
      return () => {
        window.removeEventListener('storage', on);
        window.removeEventListener('cs-local-storage', on);
      };
    },
    read,
    () => JSON.stringify(defaultValue),
  );
  let value: T;
  try {
    value = JSON.parse(raw) as T;
  } catch {
    value = defaultValue;
  }
  const set = useCallback(
    (next: T | ((current: T) => T)) => {
      let current: T;
      try {
        current = JSON.parse(read()) as T;
      } catch {
        current = defaultValue;
      }
      const resolved = typeof next === 'function' ? (next as (current: T) => T)(current) : next;
      window.localStorage.setItem(key, JSON.stringify(resolved));
      window.dispatchEvent(new Event('cs-local-storage'));
    },
    [key, read, defaultValue],
  );
  return [value, set] as const;
}

export function useDebouncedValue<T>(value: T, wait: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), wait);
    return () => clearTimeout(timer);
  }, [value, wait]);
  return [debounced] as const;
}

export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

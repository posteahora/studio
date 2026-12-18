'use client';

import { ScrollArea } from '@/ui';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export interface SegmentItem<T extends string> {
  value: T;
  label: ReactNode;
  count?: number;
  disabled?: boolean;
  title?: string;
}

/** The app's segmented control: a grey track with one ink pill that slides to what is chosen. */
export function Segment<T extends string>({ value, onChange, items, label, as = 'tabs' }: { value: T; onChange: (value: T) => void; items: SegmentItem<T>[]; label: string; as?: 'tabs' | 'filter' }) {
  const track = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const box = track.current;
    if (!box) return;
    const measure = () => {
      const chosen = box.querySelector<HTMLElement>('button[data-on]');
      if (chosen) setPill({ left: chosen.offsetLeft, width: chosen.offsetWidth });
    };
    measure();
    const watch = new ResizeObserver(measure);
    for (const child of box.querySelectorAll('button')) watch.observe(child);
    return () => watch.disconnect();
  }, [value, items.length]);
  const step = (by: number) => {
    const open = items.filter((item) => !item.disabled);
    const next = open[(open.findIndex((item) => item.value === value) + by + open.length) % open.length];
    if (!next) return;
    onChange(next.value);
    track.current?.querySelector<HTMLElement>(`button[data-value="${next.value}"]`)?.focus();
  };
  return (
    <ScrollArea scrollbars="x" className="cs-seg-scroll">
    <div
      ref={track}
      className="cs-seg"
      role={as === 'tabs' ? 'tablist' : 'group'}
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      {pill && <i aria-hidden style={pill} />}
      {items.map((item) => {
        const on = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role={as === 'tabs' ? 'tab' : undefined}
            aria-selected={as === 'tabs' ? on : undefined}
            aria-pressed={as === 'filter' ? on : undefined}
            tabIndex={on ? 0 : -1}
            data-on={on || undefined}
            data-value={item.value}
            disabled={item.disabled}
            title={item.title}
            onClick={() => onChange(item.value)}
          >
            {item.label}
            {item.count !== undefined && <small>{item.count}</small>}
          </button>
        );
      })}
    </div>
    </ScrollArea>
  );
}

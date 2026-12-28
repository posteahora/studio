import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';

/**
 * True while the element is on screen (or about to be). The open-source dashboard
 * draws a card's live preview only then, and frees it when it scrolls away: a
 * page of eighty WebGL scenes would not survive otherwise.
 */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { rootMargin: '200px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, inView] as const;
}

/**
 * True while a mouse or pen rests on the element, or the keyboard is on it: what a grid of previews plays by, one at a
 * time. A finger does not count (it opens the card, where the preview plays large), nor does the focus a closed dialog
 * gives back after a click.
 */
export function usePointed() {
  const [pointed, setPointed] = useState(false);
  return [
    pointed,
    {
      onPointerEnter: (event: PointerEvent) => setPointed(event.pointerType !== 'touch'),
      onPointerLeave: () => setPointed(false),
      onFocus: (event: FocusEvent) => setPointed((before) => before || event.target.matches(':focus-visible')),
      onBlur: () => setPointed(false),
    },
  ] as const;
}

/** Whether this device has a pointer that can rest on a card: a touch screen has not, and plays what is in view instead. */
export const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

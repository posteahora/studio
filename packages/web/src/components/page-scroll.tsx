'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { ScrollArea } from '@/ui';

/**
 * The page scrolls in one Base UI scroll area as tall as the window, so no page shows the browser's own scroll bar.
 * The browser no longer moves this box on a new page, so it goes back to the top whenever the path changes.
 */
export function PageScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    viewport.current?.scrollTo({ top: 0 });
  }, [pathname]);
  return (
    <ScrollArea className="ui-Page-scroll" viewportRef={viewport} viewportProps={{ id: 'page-scroll' }}>
      {children}
    </ScrollArea>
  );
}

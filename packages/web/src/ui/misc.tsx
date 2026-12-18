'use client';

import { ScrollArea as BaseScroll } from '@base-ui/react/scroll-area';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { createContext, forwardRef, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import { cx, space, splitStyle, type Space, type StyleProps } from './style';

/* ---------------------------------------------------------------- tabs: words with an ink line that slides to the open one */

const KeepMounted = createContext(false);

function TabsRoot({
  value,
  defaultValue,
  onChange,
  keepMounted = true,
  children,
  className,
  style,
}: {
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  keepMounted?: boolean;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: string;
}) {
  return (
    <KeepMounted.Provider value={keepMounted}>
      <BaseTabs.Root
        value={value === undefined ? undefined : value}
        defaultValue={defaultValue ?? undefined}
        onValueChange={onChange ? (next) => onChange(next as string | null) : undefined}
        className={cx('ui-Tabs-root', className)}
        style={style}
      >
        {children}
      </BaseTabs.Root>
    </KeepMounted.Provider>
  );
}

function TabsList({ children, className, ...props }: StyleProps & { children: ReactNode; grow?: boolean; justify?: string }) {
  const [css] = splitStyle(props);
  return (
    <ScrollRoot scrollbars="x" className="ui-Tabs-scroll" style={css}>
      <BaseTabs.List className={cx('ui-Tabs-list', className)}>
        {children}
        <BaseTabs.Indicator className="ui-Tabs-indicator" />
      </BaseTabs.List>
    </ScrollRoot>
  );
}

function TabsTab({ value, children, rightSection, leftSection, className, disabled }: { value: string; children?: ReactNode; rightSection?: ReactNode; leftSection?: ReactNode; className?: string; size?: string; disabled?: boolean }) {
  return (
    <BaseTabs.Tab value={value} className={cx('ui-Tabs-tab', className)} disabled={disabled}>
      {leftSection && <span className="ui-Tabs-tabSection">{leftSection}</span>}
      <span className="ui-Tabs-tabLabel">{children}</span>
      {rightSection && <span className="ui-Tabs-tabSection">{rightSection}</span>}
    </BaseTabs.Tab>
  );
}

function TabsPanel({ value, children, className, style }: { value: string; children?: ReactNode; className?: string; style?: CSSProperties }) {
  const keep = useContext(KeepMounted);
  return (
    <BaseTabs.Panel value={value} keepMounted={keep} className={cx('ui-Tabs-panel', className)} style={style}>
      {children}
    </BaseTabs.Panel>
  );
}

export const Tabs = Object.assign(TabsRoot, { List: TabsList, Tab: TabsTab, Panel: TabsPanel });

/* ---------------------------------------------------------------- scrolling */

type ScrollProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  children: ReactNode;
  /** Which way it scrolls: 'y' (the default), 'x', both, or false for no bar at all (the area still scrolls). */
  scrollbars?: 'x' | 'y' | 'xy' | false;
  /** Tallest it grows before it scrolls. */
  mah?: Space;
  mt?: Space;
  /** The scrolling element itself: its class, style and ref (a list that is focusable, labelled or scrolled from code). */
  viewportClassName?: string;
  viewportStyle?: CSSProperties;
  viewportRef?: Ref<HTMLDivElement>;
  viewportProps?: Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'className' | 'style'>;
  type?: string;
};

/**
 * Every scrolling area of the studio: Base UI's scroll area, so each one has the same thin bar that shows on hover and
 * while scrolling (never the browser's own). Extra props (data-*, aria-*) go on the root, so a selector or
 * `closest('.class')` aimed at the old scrolling element still finds it.
 */
const ScrollRoot = forwardRef<HTMLDivElement, ScrollProps>(function ScrollRoot(
  { children, className, style, mah, mt, scrollbars = 'y', viewportClassName, viewportStyle, viewportRef, viewportProps, type: _type, ...root },
  ref,
) {
  const bar = (orientation: 'vertical' | 'horizontal') => (
    <BaseScroll.Scrollbar orientation={orientation} className="ui-ScrollArea-scrollbar">
      <BaseScroll.Thumb className="ui-ScrollArea-thumb" />
    </BaseScroll.Scrollbar>
  );
  return (
    <BaseScroll.Root ref={ref} className={cx('ui-ScrollArea-root', className)} style={{ marginTop: space(mt), ...style }} {...root}>
      <BaseScroll.Viewport ref={viewportRef} className={cx('ui-ScrollArea-viewport', viewportClassName)} style={{ maxHeight: space(mah), ...viewportStyle }} {...viewportProps}>
        {children}
      </BaseScroll.Viewport>
      {(scrollbars === 'y' || scrollbars === 'xy') && bar('vertical')}
      {(scrollbars === 'x' || scrollbars === 'xy') && bar('horizontal')}
      {scrollbars === 'xy' && <BaseScroll.Corner />}
    </BaseScroll.Root>
  );
});

export const ScrollArea = Object.assign(ScrollRoot, { Autosize: ScrollRoot });

/* ---------------------------------------------------------------- show more */

/** Shows the first maxHeight pixels of its content, and a button that shows the rest, when there is more. */
export function Spoiler({ maxHeight, showLabel, hideLabel, children, className }: { maxHeight: number; showLabel: ReactNode; hideLabel: ReactNode; children: ReactNode; className?: string; styles?: unknown }) {
  const inner = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(maxHeight === 0);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => {
      setHeight(el.scrollHeight);
      setMore(maxHeight === 0 || el.scrollHeight > maxHeight + 2);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [maxHeight]);
  return (
    <div className={cx('ui-Spoiler-root', className)}>
      <div className="ui-Spoiler-content" style={{ maxHeight: open || !more ? height || undefined : maxHeight }} aria-hidden={maxHeight === 0 && !open ? true : undefined}>
        <div ref={inner}>{children}</div>
      </div>
      {more && (
        <button type="button" className="ui-Spoiler-control" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? hideLabel : showLabel}
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- copying */

export function useClipboard(timeout = 1800) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = (text: string) => {
    void navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), timeout);
    });
  };
  return { copied, copy };
}

export function CopyButton({ value, timeout, children }: { value: string; timeout?: number; children: (state: { copied: boolean; copy: () => void }) => ReactNode }) {
  const { copied, copy } = useClipboard(timeout);
  return <>{children({ copied, copy: () => copy(value) })}</>;
}

/* ---------------------------------------------------------------- tables */

function TableRoot({ children, className, verticalSpacing, style }: { children: ReactNode; className?: string; verticalSpacing?: Space; style?: CSSProperties; striped?: boolean; highlightOnHover?: boolean }) {
  return (
    <table className={cx('ui-Table-root', className)} style={{ ['--table-py' as string]: space(verticalSpacing ?? 'xs'), ...style }}>
      {children}
    </table>
  );
}
const cell = (Tag: 'td' | 'th') =>
  function Cell({ children, style, ta, ff, className, colSpan }: { children?: ReactNode; style?: CSSProperties; ta?: CSSProperties['textAlign']; ff?: string; className?: string; colSpan?: number }) {
    return (
      <Tag className={cx(`ui-Table-${Tag}`, className)} colSpan={colSpan} style={{ textAlign: ta, fontFamily: ff === 'monospace' ? 'var(--cs-mono)' : ff, ...style }}>
        {children}
      </Tag>
    );
  };
const ScrollContainer = ({ minWidth, children }: { minWidth: number; children: ReactNode }) => (
  <ScrollRoot scrollbars="x" className="ui-Table-scroll">
    <div style={{ minWidth }}>{children}</div>
  </ScrollRoot>
);
export const Table = Object.assign(TableRoot, {
  Thead: ({ children }: { children: ReactNode }) => <thead>{children}</thead>,
  Tbody: ({ children }: { children: ReactNode }) => <tbody>{children}</tbody>,
  Tr: ({ children, className }: { children: ReactNode; className?: string }) => <tr className={className}>{children}</tr>,
  Td: cell('td'),
  Th: cell('th'),
  ScrollContainer,
});

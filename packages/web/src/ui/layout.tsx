'use client';

import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { ScrollArea } from './misc';
import { color, cx, fontSize, radius, space, splitStyle, type Size, type Space, type StyleProps } from './style';
import { useT } from '@/lib/i18n';

/** Lets a part render as another element or component (a Link, a button), keeping its look. */
type Poly = { component?: ElementType; href?: string; target?: string; rel?: string; download?: string | boolean; type?: string };
type Div = Omit<ComponentPropsWithoutRef<'div'>, 'color' | 'style'> & StyleProps & Poly;

function make(base: string, defaultTag: ElementType, extra?: (props: Record<string, unknown>) => { css?: CSSProperties; data?: Record<string, unknown>; className?: string; omit?: string[] }) {
  // eslint-disable-next-line react/display-name
  return forwardRef<HTMLElement, Div & Record<string, unknown>>((props, ref) => {
    const [css, rest] = splitStyle(props);
    const { component, className, children, ...other } = rest as Div & Record<string, unknown>;
    const more = extra?.(other) ?? {};
    for (const key of more.omit ?? []) delete (other as Record<string, unknown>)[key];
    const Tag = (component ?? defaultTag) as ElementType;
    return (
      <Tag ref={ref} className={cx(base, more.className, className)} style={{ ...more.css, ...css }} {...more.data} {...other}>
        {children as ReactNode}
      </Tag>
    );
  });
}

interface FlexProps extends Div {
  gap?: Space;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: CSSProperties['flexWrap'];
  grow?: boolean;
}

export const Stack = make('ui-Stack-root', 'div', ({ gap, align, justify }) => ({
  css: { display: 'flex', flexDirection: 'column', gap: space((gap as Space) ?? 'md'), alignItems: align as string, justifyContent: justify as string },
  omit: ['gap', 'align', 'justify'],
})) as React.ForwardRefExoticComponent<FlexProps & React.RefAttributes<HTMLDivElement>>;

export const Group = make('ui-Group-root', 'div', ({ gap, align, justify, wrap, grow }) => ({
  css: {
    display: 'flex',
    flexDirection: 'row',
    gap: space((gap as Space) ?? 'md'),
    alignItems: (align as string) ?? 'center',
    justifyContent: (justify as string) ?? 'flex-start',
    flexWrap: (wrap as CSSProperties['flexWrap']) ?? 'wrap',
  },
  data: grow ? { 'data-grow': '' } : undefined,
  omit: ['gap', 'align', 'justify', 'wrap', 'grow'],
})) as React.ForwardRefExoticComponent<FlexProps & React.RefAttributes<HTMLDivElement>>;

export const Center = make('ui-Center-root', 'div', ({ inline }) => ({
  css: { display: inline ? 'inline-flex' : 'flex', alignItems: 'center', justifyContent: 'center' },
  omit: ['inline'],
})) as React.ForwardRefExoticComponent<Div & { inline?: boolean } & React.RefAttributes<HTMLDivElement>>;

type Cols = number | Partial<Record<'base' | 'xs' | 'sm' | 'md' | 'lg' | 'xl', number>>;
const BREAKS = ['base', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
export const SimpleGrid = make('ui-SimpleGrid-root', 'div', ({ cols, spacing, verticalSpacing }) => {
  const table = typeof cols === 'number' || cols === undefined ? { base: (cols as number) ?? 1 } : (cols as Partial<Record<string, number>>);
  const css: Record<string, string | undefined> = { gap: `${space((verticalSpacing as Space) ?? (spacing as Space) ?? 'md')} ${space((spacing as Space) ?? 'md')}` };
  let last = table.base ?? 1;
  for (const b of BREAKS) {
    last = table[b] ?? last;
    css[`--cols-${b}`] = String(last);
  }
  return { css: css as CSSProperties, omit: ['cols', 'spacing', 'verticalSpacing'] };
}) as React.ForwardRefExoticComponent<Div & { cols?: Cols; spacing?: Space; verticalSpacing?: Space } & React.RefAttributes<HTMLDivElement>>;

export const Card = make('ui-Card-root', 'div', ({ withBorder, padding }) => ({
  css: padding !== undefined ? { padding: space(padding as Space) } : undefined,
  omit: ['withBorder', 'padding', 'shadow', 'radius'],
})) as React.ForwardRefExoticComponent<Div & { withBorder?: boolean; padding?: Space; shadow?: string; radius?: Space } & React.RefAttributes<HTMLDivElement>>;

export const Paper = make('ui-Paper-root', 'div', () => ({ omit: ['withBorder', 'shadow', 'radius'] })) as React.ForwardRefExoticComponent<
  Div & { withBorder?: boolean; shadow?: string; radius?: Space } & React.RefAttributes<HTMLDivElement>
>;

interface TextProps extends Div {
  size?: Size | number;
  truncate?: boolean | 'end' | 'start';
  lineClamp?: number;
  span?: boolean;
  inherit?: boolean;
  inline?: boolean;
  title?: string;
}

const TextBase = make('ui-Text-root', 'p', ({ size, truncate, lineClamp, span, inherit, inline }) => ({
  css: {
    fontSize: inherit ? 'inherit' : fontSize((size as Space) ?? undefined),
    ...(truncate ? { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } : {}),
    ...(lineClamp ? { display: '-webkit-box', WebkitLineClamp: lineClamp as number, WebkitBoxOrient: 'vertical', overflow: 'hidden' } : {}),
    ...(inline ? { lineHeight: 1 } : {}),
  } as CSSProperties,
  data: { 'data-size': size ?? undefined, ...(span ? {} : {}) },
  omit: ['size', 'truncate', 'lineClamp', 'span', 'inherit', 'inline'],
})) as React.ForwardRefExoticComponent<TextProps & React.RefAttributes<HTMLParagraphElement>>;

export const Text = forwardRef<HTMLParagraphElement, TextProps>(({ span, component, ...props }, ref) => (
  <TextBase ref={ref} component={component ?? (span ? 'span' : undefined)} {...props} />
));
Text.displayName = 'Text';

/** A Text that defaults to a span. */
export const Span = forwardRef<HTMLParagraphElement, TextProps>((props, ref) => <Text ref={ref} component="span" {...props} />);
Span.displayName = 'Span';

export const Title = forwardRef<HTMLHeadingElement, Div & { order?: 1 | 2 | 3 | 4 | 5 | 6; size?: Space }>(({ order = 1, size, ...props }, ref) => {
  const [css, rest] = splitStyle(props);
  const { component, className, children, ...other } = rest as Div;
  const Tag = (component ?? `h${order}`) as ElementType;
  return (
    <Tag ref={ref} className={cx('ui-Title-root', className)} data-order={order} style={{ ...(size ? { fontSize: fontSize(size) } : {}), ...css }} {...other}>
      {children}
    </Tag>
  );
});
Title.displayName = 'Title';

export const Anchor = forwardRef<HTMLAnchorElement, Div & { size?: Size | number; underline?: 'always' | 'hover' | 'never' | 'not-hover'; inherit?: boolean; disabled?: boolean; title?: string; onClick?: React.MouseEventHandler }>(
  ({ size, underline = 'always', inherit, ...props }, ref) => {
    const [css, rest] = splitStyle(props);
    const { component, className, children, ...other } = rest as Div;
    const Tag = (component ?? 'a') as ElementType;
    return (
      <Tag ref={ref} className={cx('ui-Anchor-root', className)} data-underline={underline} style={{ fontSize: inherit ? 'inherit' : fontSize(size), ...css }} {...other}>
        {children}
      </Tag>
    );
  },
);
Anchor.displayName = 'Anchor';

export const Code = forwardRef<HTMLElement, Div & { block?: boolean }>(({ block, ...props }, ref) => {
  const [css, rest] = splitStyle(props);
  const { component, className, children, ...other } = rest as Div;
  const Tag = (component ?? (block ? 'pre' : 'code')) as ElementType;
  if (block) {
    // A block of code scrolls sideways in the studio's own scroll area, never with the browser's bar.
    return (
      <ScrollArea scrollbars="x" className={cx('ui-Code-scroll', className)} style={css}>
        <Tag ref={ref} className="ui-Code-root" data-block {...other}>
          {children}
        </Tag>
      </ScrollArea>
    );
  }
  return (
    <Tag ref={ref} className={cx('ui-Code-root', className)} style={css} {...other}>
      {children}
    </Tag>
  );
});
Code.displayName = 'Code';

export const Badge = forwardRef<HTMLSpanElement, Div & { variant?: string; color?: string; size?: Size; leftSection?: ReactNode }>(({ variant = 'filled', color: tone, size, leftSection, ...props }, ref) => {
  const [css, rest] = splitStyle(props);
  const { className, children, component, ...other } = rest as Div;
  const Tag = (component ?? 'span') as ElementType;
  return (
    <Tag ref={ref} className={cx('ui-Badge-root', className)} data-variant={variant} data-color={tone} data-size={size} style={{ ...(tone ? { '--badge-color': color(tone) } : {}), ...css } as CSSProperties} {...other}>
      {leftSection}
      {children}
    </Tag>
  );
});
Badge.displayName = 'Badge';

export const Skeleton = forwardRef<HTMLDivElement, Div & { radius?: Space; visible?: boolean; circle?: boolean }>(({ radius: r, visible = true, circle, ...props }, ref) => {
  const [css, rest] = splitStyle(props);
  const { className, children, component, ...other } = rest as Div;
  return (
    <div ref={ref} className={cx('ui-Skeleton-root', className)} data-visible={visible || undefined} aria-hidden={visible || undefined} style={{ borderRadius: circle ? '999px' : radius(r), ...css }} {...other}>
      {children}
    </div>
  );
});
Skeleton.displayName = 'Skeleton';

const LOADER = { xs: 18, sm: 22, md: 36, lg: 44, xl: 58 } as const;
export const Loader = ({ size = 'md', color: tone, className, style }: { size?: Size | number; color?: string; className?: string; style?: CSSProperties }) => {
  const t = useT();
  const px = typeof size === 'number' ? size : LOADER[size];
  return <span role="status" aria-label={t('Loading')} className={cx('ui-Loader-root', className)} style={{ width: px, height: px, color: color(tone), ...style }} />;
};

/** A quiet panel with a message: grey, or red / yellow / blue / green when it says something went wrong or right. */
export const Alert = forwardRef<HTMLDivElement, Div & { color?: string; title?: ReactNode; icon?: ReactNode; withCloseButton?: boolean; onClose?: () => void; variant?: string; radius?: Space }>(
  ({ color: tone = 'gray', title, icon, withCloseButton, onClose, variant, radius: _r, ...props }, ref) => {
  const t = useT();
    const [css, rest] = splitStyle(props);
    const { className, children, component, ...other } = rest as Div;
    return (
      <div ref={ref} role={tone === 'red' ? 'alert' : undefined} className={cx('ui-Alert-root', className)} data-color={tone} style={css} {...other}>
        {icon && <span className="ui-Alert-icon">{icon}</span>}
        <div className="ui-Alert-body">
          {title && <div className="ui-Alert-title">{title}</div>}
          {children !== undefined && children !== null && <div className="ui-Alert-message">{children}</div>}
        </div>
        {withCloseButton && (
          <button type="button" className="ui-Alert-close" aria-label={t('Close')} onClick={onClose}>
            ×
          </button>
        )}
      </div>
    );
  },
);
Alert.displayName = 'Alert';

function ListRoot({ children, size, spacing, type = 'unordered', className, style, ...props }: Div & { size?: Size; spacing?: Space; type?: 'ordered' | 'unordered' }) {
  const [css] = splitStyle({ ...props, style });
  const Tag = type === 'ordered' ? 'ol' : 'ul';
  return (
    <Tag className={cx('ui-List-root', className)} style={{ fontSize: fontSize(size), ['--list-spacing' as string]: space(spacing ?? 0), ...css }}>
      {children}
    </Tag>
  );
}
function ListItem({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <li className={cx('ui-List-item', className)} style={style}>
      {children}
    </li>
  );
}
export const List = Object.assign(ListRoot, { Item: ListItem });

export { color as tokenColor };

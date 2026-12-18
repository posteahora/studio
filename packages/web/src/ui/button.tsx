'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { forwardRef, isValidElement, type ComponentPropsWithoutRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { color, cx, radius, splitStyle, type Space, type StyleProps } from './style';

type Variant = 'filled' | 'default' | 'subtle' | 'light' | 'outline' | 'transparent' | 'white';

interface Common extends StyleProps {
  variant?: Variant;
  color?: string;
  loading?: boolean;
  disabled?: boolean;
  /** Renders as a link or another component (Next's Link) with the button's look. */
  component?: ElementType;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  radius?: Space;
  children?: ReactNode;
}

export interface ButtonProps extends Common, Omit<ComponentPropsWithoutRef<'button'>, 'color' | 'style' | 'children'> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'compact-xs' | 'compact-sm' | 'compact-md';
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  fullWidth?: boolean;
}

const Spinner = () => <span className="ui-Loader-root" data-inline="" aria-hidden="true" />;

/** Turns a `component`/`href` into Base UI's `render`, so a link keeps a link's semantics. */
function renderOf(component: ElementType | undefined, href: string | undefined) {
  if (!component && !href) return undefined;
  const Tag = (component ?? 'a') as ElementType;
  return <Tag />;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const [css, rest] = splitStyle(props);
  const { variant = 'filled', size = 'sm', color: tone, loading, disabled, component, leftSection, rightSection, fullWidth, radius: r, className, children, type, ...other } = rest;
  const render = renderOf(component, other.href);
  const off = disabled || loading;
  return (
    <BaseButton
      ref={ref}
      render={render}
      nativeButton={!render}
      type={render ? undefined : (type ?? 'button')}
      disabled={off}
      focusableWhenDisabled={loading}
      className={cx('ui-Button-root', className)}
      data-variant={variant}
      data-size={size}
      data-danger={tone === 'red' ? '' : undefined}
      data-color={tone}
      data-loading={loading || undefined}
      data-full={fullWidth || undefined}
      style={{ ...(r !== undefined ? { borderRadius: radius(r) } : {}), ...(tone && tone !== 'red' && variant !== 'filled' ? { color: color(tone) } : {}), ...css } as CSSProperties}
      {...other}
    >
      <span className="ui-Button-inner">
        {loading ? <Spinner /> : leftSection && <span className="ui-Button-section" data-position="left">{leftSection}</span>}
        <span className="ui-Button-label">{children}</span>
        {rightSection && <span className="ui-Button-section" data-position="right">{rightSection}</span>}
      </span>
    </BaseButton>
  );
});
Button.displayName = 'Button';

const ICON = { xs: 18, sm: 22, md: 28, lg: 34, xl: 44 } as const;

export interface ActionIconProps extends Common, Omit<ComponentPropsWithoutRef<'button'>, 'color' | 'style' | 'children'> {
  size?: keyof typeof ICON | number;
}

export const ActionIcon = forwardRef<HTMLButtonElement, ActionIconProps>((props, ref) => {
  const [css, rest] = splitStyle(props);
  const { variant = 'filled', size = 'md', color: tone, loading, disabled, component, radius: r, className, children, type, ...other } = rest;
  const render = renderOf(component, other.href);
  const px = typeof size === 'number' ? size : ICON[size];
  return (
    <BaseButton
      ref={ref}
      render={render}
      nativeButton={!render}
      type={render ? undefined : (type ?? 'button')}
      disabled={disabled || loading}
      className={cx('ui-ActionIcon-root', className)}
      data-variant={variant}
      data-color={tone}
      data-danger={tone === 'red' ? '' : undefined}
      data-loading={loading || undefined}
      style={{ width: px, height: px, minWidth: px, ...(r !== undefined ? { borderRadius: radius(r) } : {}), ...(tone && variant !== 'filled' ? { color: color(tone) } : {}), ...css } as CSSProperties}
      {...other}
    >
      {loading ? <Spinner /> : isValidElement(children) || typeof children !== 'object' ? children : children}
    </BaseButton>
  );
});
ActionIcon.displayName = 'ActionIcon';

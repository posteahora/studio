'use client';

import { Dialog } from '@base-ui/react/dialog';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { Children, createContext, isValidElement, useContext, useEffect, useState, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ScrollArea } from './misc';
import { color, cx } from './style';
import { useT } from '@/lib/i18n';

type Side = 'top' | 'bottom' | 'left' | 'right';
type Align = 'start' | 'center' | 'end';
/** "bottom-end" → side bottom, align end. */
function place(position: string | undefined, fallback: Side): { side: Side; align: Align } {
  const [side, align] = (position ?? fallback).split('-') as [Side, Align | undefined];
  return { side, align: align ?? 'center' };
}

const Close = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const Tick = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const WIDTH: Record<string, string> = { xs: '320px', sm: '380px', md: '440px', lg: '620px', xl: '780px' };

export interface ModalProps {
  opened: boolean;
  onClose: () => void;
  title?: ReactNode;
  children?: ReactNode;
  size?: keyof typeof WIDTH | number | string;
  /** Kept for the pages written for the old library: a modal is always centred. */
  centered?: boolean;
  withCloseButton?: boolean;
  closeOnClickOutside?: boolean;
  className?: string;
}

/** A centred dialog: white, 28px corners, a backdrop, the title and a close button on top. */
export function Modal({ opened, onClose, title, children, size = 'md', withCloseButton = true, closeOnClickOutside = true, className }: ModalProps) {
  const t = useT();
  const width = typeof size === 'number' ? `${size}px` : (WIDTH[size] ?? size);
  return (
    <Dialog.Root
      open={opened}
      onOpenChange={(open, details) => {
        if (open) return;
        if (!closeOnClickOutside && details?.reason === 'outside-press') return;
        onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="ui-Modal-overlay" />
        <Dialog.Popup className={cx('ui-Modal-content', className)} style={{ ['--modal-width' as string]: width }}>
          <ScrollArea className="ui-Modal-scroll">
          {(title || withCloseButton) && (
            <header className="ui-Modal-header">
              {title ? <Dialog.Title className="ui-Modal-title">{title}</Dialog.Title> : <span />}
              {withCloseButton && (
                <Dialog.Close className="ui-Modal-close" aria-label={t('Close')}>
                  <Close />
                </Dialog.Close>
              )}
            </header>
          )}
          <div className="ui-Modal-body">{children}</div>
          </ScrollArea>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* ---------------------------------------------------------------- menus */

interface MenuProps {
  children: ReactNode;
  position?: string;
  /** Always in a portal; kept so the old pages compile. */
  withinPortal?: boolean;
  opened?: boolean;
  onChange?: (opened: boolean) => void;
}

function MenuRoot({ children, position, opened, onChange }: MenuProps) {
  const { side, align } = place(position, 'bottom');
  return (
    <BaseMenu.Root open={opened} onOpenChange={onChange ? (open) => onChange(open) : undefined}>
      <PlaceContext side={side} align={align}>
        {children}
      </PlaceContext>
    </BaseMenu.Root>
  );
}

// The dropdown needs the root's placement; a tiny context passes it down.
const Placement = createContext<{ side: Side; align: Align }>({ side: 'bottom', align: 'end' });
function PlaceContext({ side, align, children }: { side: Side; align: Align; children: ReactNode }) {
  return <Placement.Provider value={{ side, align }}>{children}</Placement.Provider>;
}

/** Takes what a Tooltip around it hands down, so the button that opens a menu can have one. */
function MenuTarget({ children, ...props }: { children: ReactElement }) {
  return <BaseMenu.Trigger {...props} render={children} />;
}

function MenuDropdown({ children, className, style, p }: { children: ReactNode; className?: string; style?: CSSProperties; p?: string | number }) {
  const { side, align } = useContext(Placement);
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner side={side} align={align} sideOffset={8} collisionPadding={12} className="ui-Floating-positioner">
        <BaseMenu.Popup className={cx('ui-Menu-dropdown', className)} style={{ ...(p !== undefined ? { padding: typeof p === 'number' ? p : undefined } : {}), ...style }}>
          <ScrollArea className="ui-Popup-scroll">{children}</ScrollArea>
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

interface MenuItemProps {
  children?: ReactNode;
  onClick?: () => void;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  color?: string;
  disabled?: boolean;
  component?: ElementType;
  href?: string;
  target?: string;
  rel?: string;
  closeMenuOnClick?: boolean;
}

function MenuItem({ children, onClick, leftSection, rightSection, color: tone, disabled, component, href, target, rel, closeMenuOnClick = true }: MenuItemProps) {
  const Tag = (component ?? (href ? 'a' : undefined)) as ElementType | undefined;
  return (
    <BaseMenu.Item
      className="ui-Menu-item"
      data-danger={tone === 'red' ? '' : undefined}
      disabled={disabled}
      closeOnClick={closeMenuOnClick}
      onClick={onClick}
      render={Tag ? <Tag href={href} target={target} rel={rel} /> : undefined}
      style={tone && tone !== 'red' ? { color: color(tone) } : undefined}
    >
      {leftSection && <span className="ui-Menu-itemSection">{leftSection}</span>}
      <span className="ui-Menu-itemLabel">{children}</span>
      {rightSection && <span className="ui-Menu-itemSection" data-position="right">{rightSection}</span>}
    </BaseMenu.Item>
  );
}

interface MenuChoicesProps<Value extends string> {
  label: string;
  value: Value;
  onChange: (value: Value) => void;
  /** `lang` when a choice is written in a language of its own, so a screen reader says it right. */
  choices: { value: Value; label: string; lang?: string; icon?: ReactNode }[];
}

/** One of a few, with a tick on the current one. */
function MenuChoices<Value extends string>({ label, value, onChange, choices }: MenuChoicesProps<Value>) {
  return (
    <BaseMenu.RadioGroup aria-label={label} value={value} onValueChange={(next: Value) => onChange(next)}>
      {choices.map((choice) => (
        <BaseMenu.RadioItem key={choice.value} value={choice.value} className="ui-Menu-item" closeOnClick>
          {choice.icon && <span className="ui-Menu-itemSection">{choice.icon}</span>}
          <span className="ui-Menu-itemLabel" lang={choice.lang}>
            {choice.label}
          </span>
          <BaseMenu.RadioItemIndicator className="ui-Menu-itemSection" data-position="right">
            <Tick />
          </BaseMenu.RadioItemIndicator>
        </BaseMenu.RadioItem>
      ))}
    </BaseMenu.RadioGroup>
  );
}

const MenuDivider = () => <BaseMenu.Separator className="ui-Menu-divider" />;
const MenuLabel = ({ children }: { children: ReactNode }) => <div className="ui-Menu-label">{children}</div>;

export const Menu = Object.assign(MenuRoot, { Target: MenuTarget, Dropdown: MenuDropdown, Item: MenuItem, Choices: MenuChoices, Divider: MenuDivider, Label: MenuLabel });

/* ---------------------------------------------------------------- tooltips */

export interface TooltipProps {
  label: ReactNode;
  children: ReactElement;
  position?: string;
  disabled?: boolean;
  multiline?: boolean;
  w?: number | string;
  withArrow?: boolean;
  openDelay?: number;
}

/** A dark label over a control, with a small tail. Shown on hover and on keyboard focus. */
export function Tooltip({ label, children, position, disabled, multiline, w, withArrow = true, openDelay = 250 }: TooltipProps) {
  const { side, align } = place(position, 'top');
  const child = Children.only(children);
  if (disabled || !label || !isValidElement(child)) return child;
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger delay={openDelay} render={child as ReactElement<Record<string, unknown>>} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} align={align} sideOffset={9} collisionPadding={8} className="ui-Floating-positioner" data-tooltip="">
          <BaseTooltip.Popup className="ui-Tooltip-tooltip" data-multiline={multiline || undefined} style={w !== undefined ? { width: w, whiteSpace: 'normal' } : undefined}>
            {withArrow && <BaseTooltip.Arrow className="ui-Tooltip-arrow" />}
            {label}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

/** Puts its children into another element on the page, found by a selector, once it exists. */
export function Portal({ target, children }: { target?: string; children: ReactNode }) {
  const [node, setNode] = useState<Element | null>(null);
  useEffect(() => {
    setNode(target ? document.querySelector(target) : document.body);
  }, [target]);
  return node ? createPortal(children, node) : null;
}

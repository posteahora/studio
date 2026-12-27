'use client';

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Field } from '@base-ui/react/field';
import { NumberField } from '@base-ui/react/number-field';
import { Select as BaseSelect } from '@base-ui/react/select';
import { Slider as BaseSlider } from '@base-ui/react/slider';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { Toggle } from '@base-ui/react/toggle';
import {
  forwardRef,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { ScrollArea } from './misc';
import { cx, splitStyle, type StyleProps } from './style';
import { Icon } from '@/components/icons';
import { useT } from '@/lib/i18n';

/* ---------------------------------------------------------------- the frame every field shares */

interface Frame extends StyleProps {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  withAsterisk?: boolean;
}

function Wrapper({ label, description, error, required, withAsterisk, className, style, children, id }: Frame & { children: ReactNode; id?: string }) {
  return (
    <Field.Root className={cx('ui-InputWrapper-root', className)} style={style} invalid={Boolean(error) || undefined}>
      {label && (
        <Field.Label className="ui-InputWrapper-label" htmlFor={id}>
          {label}
          {(required || withAsterisk) && <span className="ui-InputWrapper-required" aria-hidden="true"> *</span>}
        </Field.Label>
      )}
      {description && <Field.Description className="ui-InputWrapper-description">{description}</Field.Description>}
      {children}
      {error && typeof error !== 'boolean' && (
        <p className="ui-InputWrapper-error" role="alert">
          {error}
        </p>
      )}
    </Field.Root>
  );
}

/** Pulls the frame's own props (label, sizes, margins) off; the rest goes to the input. */
function frame<T extends Frame>(props: T) {
  const { label, description, error, required, withAsterisk, ...rest } = props;
  const [css, input] = splitStyle(rest);
  const { className, ...inputProps } = input as typeof input & { className?: string };
  return { frame: { label, description, error, required, withAsterisk, className, style: css }, input: inputProps, required };
}

type Sections = { leftSection?: ReactNode; rightSection?: ReactNode; size?: string; variant?: string; radius?: unknown };

/* ---------------------------------------------------------------- text fields */

export type TextInputProps = Frame & Sections & Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'style' | 'color'>;

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
  const auto = useId();
  const { frame: f, input, required } = frame(props);
  const { leftSection, rightSection, size, variant, radius, id = auto, ...rest } = input as TextInputProps;
  return (
    <Wrapper {...f} id={id}>
      <div className="ui-Input-wrapper" data-left={leftSection ? '' : undefined} data-right={rightSection ? '' : undefined} data-size={size}>
        {leftSection && <span className="ui-Input-section" data-position="left">{leftSection}</span>}
        <input ref={ref} id={id} required={required} aria-invalid={f.error ? true : undefined} className="ui-Input-input" {...rest} />
        {rightSection && <span className="ui-Input-section" data-position="right">{rightSection}</span>}
      </div>
    </Wrapper>
  );
});
TextInput.displayName = 'TextInput';

export const PasswordInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => <TextInput ref={ref} type="password" {...props} />);
PasswordInput.displayName = 'PasswordInput';

export type TextareaProps = Frame &
  Sections &
  Omit<ComponentPropsWithoutRef<'textarea'>, 'style' | 'color'> & { autosize?: boolean; minRows?: number; maxRows?: number };

/** A text box that grows with what is typed, between minRows and maxRows. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>((props, outer) => {
  const auto = useId();
  const { frame: f, input, required } = frame(props);
  const { autosize, minRows = 2, maxRows, rightSection, leftSection, size, variant, radius, id = auto, onChange, value, ...rest } = input as TextareaProps;
  const own = useRef<HTMLTextAreaElement | null>(null);
  const fit = () => {
    const el = own.current;
    if (!el || !autosize) return;
    el.style.height = 'auto';
    const line = parseFloat(getComputedStyle(el).lineHeight) || 22;
    const pad = el.offsetHeight - el.clientHeight + parseFloat(getComputedStyle(el).paddingTop) + parseFloat(getComputedStyle(el).paddingBottom);
    const max = maxRows ? maxRows * line + pad : Infinity;
    el.style.height = `${Math.min(max, Math.max(minRows * line + pad, el.scrollHeight + (el.offsetHeight - el.clientHeight)))}px`;
    el.style.overflowY = el.scrollHeight + pad > max ? 'auto' : 'hidden';
  };
  useLayoutEffect(fit, [value, autosize, minRows, maxRows]);
  return (
    <Wrapper {...f} id={id}>
      <div className="ui-Input-wrapper" data-right={rightSection ? '' : undefined} data-multiline="">
        <textarea
          ref={(node) => {
            own.current = node;
            if (typeof outer === 'function') outer(node);
            else if (outer) outer.current = node;
          }}
          id={id}
          rows={minRows}
          required={required}
          value={value}
          aria-invalid={f.error ? true : undefined}
          className="ui-Input-input"
          onChange={(event) => {
            onChange?.(event);
            fit();
          }}
          {...rest}
        />
        {rightSection && <span className="ui-Input-section" data-position="right">{rightSection}</span>}
      </div>
    </Wrapper>
  );
});
Textarea.displayName = 'Textarea';

/* ---------------------------------------------------------------- numbers */

export interface NumberInputProps extends Frame {
  value?: number | string;
  onChange?: (value: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  decimalScale?: number;
  placeholder?: string;
  disabled?: boolean;
  suffix?: string;
  hideControls?: boolean;
  'aria-label'?: string;
}

export function NumberInput(props: NumberInputProps) {
  const t = useT();
  const id = useId();
  const { frame: f, input } = frame(props);
  const { value, onChange, min, max, step = 1, decimalScale, placeholder, disabled, hideControls, ...aria } = input as NumberInputProps;
  const numeric = typeof value === 'number' ? value : value === '' || value === undefined ? null : Number(value);
  return (
    <Wrapper {...f} id={id}>
      <NumberField.Root
        id={id}
        value={Number.isFinite(numeric as number) ? numeric : null}
        onValueChange={(next) => onChange?.(next ?? '')}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        format={{ useGrouping: false, ...(decimalScale !== undefined ? { maximumFractionDigits: decimalScale } : {}) }}
      >
        <NumberField.Group className="ui-Input-wrapper ui-NumberInput-group">
          <NumberField.Input className="ui-Input-input" placeholder={placeholder} aria-label={aria['aria-label']} />
          {!hideControls && (
            <span className="ui-NumberInput-controls">
              <NumberField.Increment className="ui-NumberInput-control" aria-label={t('More')}>
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 6.5 5 3.5l3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </NumberField.Increment>
              <NumberField.Decrement className="ui-NumberInput-control" aria-label={t('Less')}>
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </NumberField.Decrement>
            </span>
          )}
        </NumberField.Group>
      </NumberField.Root>
    </Wrapper>
  );
}

/* ---------------------------------------------------------------- choosing one of a list */

type Item = string | { value: string; label: string; disabled?: boolean };

export interface SelectProps extends Frame {
  data: readonly Item[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  /** Adds an empty choice at the top that clears the value. */
  clearable?: boolean;
  allowDeselect?: boolean;
  /** Typing a letter jumps to the first match; there is no separate search box. */
  searchable?: boolean;
  nothingFoundMessage?: ReactNode;
  disabled?: boolean;
  size?: string;
  comboboxProps?: unknown;
  'aria-label'?: string;
}

const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const Check = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export function Select(props: SelectProps) {
  const id = useId();
  const { frame: f, input } = frame(props);
  const { data, value, onChange, placeholder, clearable, disabled, size, ...aria } = input as SelectProps;
  const items = data.map((item) => (typeof item === 'string' ? { value: item, label: item } : item));
  const all = clearable ? [{ value: null as string | null, label: placeholder ?? '—' }, ...items] : items;
  return (
    <Wrapper {...f} id={id}>
      <BaseSelect.Root items={all} value={value} onValueChange={(next) => onChange((next as string | null) ?? null)} disabled={disabled}>
        <BaseSelect.Trigger id={id} className="ui-Input-input ui-Select-trigger" data-size={size} aria-label={aria['aria-label']}>
          <BaseSelect.Value className="ui-Select-value" placeholder={placeholder} />
          <BaseSelect.Icon className="ui-Select-icon">
            <Chevron />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        <BaseSelect.Portal>
          <BaseSelect.Positioner className="ui-Floating-positioner" sideOffset={6} alignItemWithTrigger={false} collisionPadding={12}>
            <BaseSelect.Popup className="ui-Select-dropdown">
              <ScrollArea className="ui-Popup-scroll">
              <BaseSelect.List className="ui-Select-list">
                {all.map((item) => (
                  <BaseSelect.Item key={item.value ?? '∅'} value={item.value} disabled={'disabled' in item ? item.disabled : undefined} className="ui-Select-option">
                    <BaseSelect.ItemText>{item.label}</BaseSelect.ItemText>
                    <BaseSelect.ItemIndicator className="ui-Select-check">
                      <Check />
                    </BaseSelect.ItemIndicator>
                  </BaseSelect.Item>
                ))}
              </BaseSelect.List>
              </ScrollArea>
            </BaseSelect.Popup>
          </BaseSelect.Positioner>
        </BaseSelect.Portal>
      </BaseSelect.Root>
    </Wrapper>
  );
}

/** A row of choices with one ink pill that slides to the chosen one. */
export function SegmentedControl({
  data,
  value,
  onChange,
  size,
  className,
  'aria-label': label,
}: {
  data: readonly (string | { value: string; label: ReactNode; disabled?: boolean })[];
  value: string;
  onChange: (value: string) => void;
  size?: string;
  className?: string;
  'aria-label'?: string;
}) {
  const items = data.map((item) => (typeof item === 'string' ? { value: item, label: item } : item));
  const track = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<CSSProperties>({ opacity: 0 });
  const index = items.findIndex((item) => item.value === value);
  const keys = items.map((item) => item.value).join('\u0000');
  // The pill is placed on the picked segment by its position, not by a pressed attribute that may not be set yet.
  useLayoutEffect(() => {
    const place = () => {
      const on = track.current?.querySelectorAll<HTMLElement>('.ui-SegmentedControl-label')[index];
      setPill(on ? { left: on.offsetLeft, width: on.offsetWidth, opacity: 1 } : { opacity: 0 });
    };
    place();
    const observer = new ResizeObserver(place);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, [index, keys]);
  return (
    <ToggleGroup
      ref={track}
      value={[value]}
      onValueChange={(next) => next.length > 0 && onChange(String(next[next.length - 1]))}
      className={cx('ui-SegmentedControl-root', className)}
      data-size={size}
      aria-label={label}
    >
      <i className="ui-SegmentedControl-indicator" style={pill} aria-hidden="true" />
      {items.map((item) => (
        <Toggle key={item.value} value={item.value} className="ui-SegmentedControl-label" disabled={'disabled' in item ? item.disabled : undefined}>
          {item.label}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/* ---------------------------------------------------------------- sliders */

export interface SliderProps extends StyleProps {
  value: number;
  onChange: (value: number) => void;
  onChangeEnd?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** A label over the thumb while it is held: text, a function of the value, or null for none. */
  label?: ReactNode | ((value: number) => ReactNode) | null;
  size?: number | string;
  thumbSize?: number;
  color?: string;
  'aria-label'?: string;
}

export function Slider(props: SliderProps) {
  const [css, rest] = splitStyle(props);
  const { value, onChange, onChangeEnd, min = 0, max = 100, step = 1, disabled, label, size, thumbSize, color: tone, className, ...aria } = rest as SliderProps;
  const track = typeof size === 'number' ? size : size === 'xs' ? 3 : size === 'sm' ? 4 : size === 'lg' ? 7 : 5;
  const shown = label === undefined ? value : typeof label === 'function' ? label(value) : label;
  return (
    <BaseSlider.Root
      value={value}
      onValueChange={(next) => onChange(Array.isArray(next) ? (next[0] as number) : (next as number))}
      onValueCommitted={onChangeEnd ? (next) => onChangeEnd(Array.isArray(next) ? (next[0] as number) : (next as number)) : undefined}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={cx('ui-Slider-root', className)}
      style={{ ['--slider-size' as string]: `${track}px`, ['--slider-thumb' as string]: `${thumbSize ?? track * 3 + 2}px`, ...(tone ? { ['--slider-color' as string]: tone } : {}), ...css }}
    >
      <BaseSlider.Control className="ui-Slider-control">
        <BaseSlider.Track className="ui-Slider-track">
          <BaseSlider.Indicator className="ui-Slider-bar" />
          <BaseSlider.Thumb className="ui-Slider-thumb" aria-label={aria['aria-label']}>
            {shown !== null && shown !== undefined && <span className="ui-Slider-label">{shown}</span>}
          </BaseSlider.Thumb>
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}

/* ---------------------------------------------------------------- files and colours */

/** Opens the file picker from any button: children get the props to spread on it. */
export function FileButton<M extends boolean = false>({
  onChange,
  accept,
  multiple,
  children,
  disabled,
}: {
  onChange: (files: M extends true ? File[] : File | null) => void;
  accept?: string;
  multiple?: M;
  disabled?: boolean;
  children: (props: { onClick: () => void }) => ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const files = [...(event.target.files ?? [])];
          (onChange as (value: unknown) => void)(multiple ? files : (files[0] ?? null));
          event.target.value = '';
        }}
      />
      {children({ onClick: () => input.current?.click() })}
    </>
  );
}

export function FileInput({
  label,
  description,
  placeholder,
  accept,
  value,
  onChange,
  clearable,
  ...props
}: Frame & { placeholder?: string; accept?: string; value: File | null; onChange: (file: File | null) => void; clearable?: boolean }) {
  const t = useT();
  const id = useId();
  const [css, rest] = splitStyle(props);
  return (
    <Wrapper label={label} description={description} style={css} className={rest.className} id={id}>
      <div className="ui-Input-wrapper" data-right={clearable && value ? '' : undefined}>
        <FileButton accept={accept} onChange={(file: File | null) => onChange(file)}>
          {({ onClick }) => (
            <button id={id} type="button" className="ui-Input-input ui-FileInput-input" data-placeholder={value ? undefined : ''} onClick={onClick}>
              {value ? value.name : (placeholder ?? t('Choose a file'))}
            </button>
          )}
        </FileButton>
        {clearable && value && (
          <button type="button" className="ui-Input-section ui-Input-clear" data-position="right" aria-label={t('Remove the file')} onClick={() => onChange(null)}>
            ×
          </button>
        )}
      </div>
    </Wrapper>
  );
}

export function ColorSwatch({ color: value, size = 20, style, className }: { color: string; size?: number; withShadow?: boolean; style?: CSSProperties; className?: string; component?: unknown }) {
  return <span className={cx('ui-ColorSwatch-root', className)} style={{ width: size, height: size, background: value, ...style }} />;
}

/** A colour as a hex code, with the system's colour picker behind the swatch. */
export function ColorInput({ label, description, value, onChange, ...props }: Frame & { value: string; onChange: (value: string) => void; format?: string }) {
  const t = useT();
  const id = useId();
  const [css, rest] = splitStyle(props);
  const hex = /^#[0-9a-f]{6}$/i.test(value) ? value : '#000000';
  return (
    <Wrapper label={label} description={description} style={css} className={(rest as { className?: string }).className} id={id}>
      <div className="ui-Input-wrapper" data-left="">
        <label className="ui-Input-section ui-ColorInput-swatch" data-position="left" style={{ background: value }}>
          <input type="color" value={hex} onChange={(event) => onChange(event.target.value)} aria-label={t('Pick a colour')} />
        </label>
        <input id={id} className="ui-Input-input" value={value} onChange={(event) => onChange(event.target.value)} spellCheck={false} />
      </div>
    </Wrapper>
  );
}

/* ---------------------------------------------------------------- one yes or no */

/** A box to tick, with its text beside it. */
export function Checkbox({ label, checked, onChange, disabled }: { label: ReactNode; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) {
  return (
    <label className="ui-Checkbox-root">
      <BaseCheckbox.Root className="ui-Checkbox-box" checked={checked} disabled={disabled} onCheckedChange={(next) => onChange(next)}>
        <BaseCheckbox.Indicator className="ui-Checkbox-mark">
          <Icon.Tick size={14} />
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      <span>{label}</span>
    </label>
  );
}

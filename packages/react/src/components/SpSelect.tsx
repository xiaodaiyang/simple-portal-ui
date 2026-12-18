import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { ControlSize, SelectOptionInput } from '../types';
import { cx, normalizeOptions } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpSelectProps {
  options: SelectOptionInput[];
  placeholder?: string;
  icon?: string;
  size?: ControlSize;
  label?: string;
  disabled?: boolean;
  id?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  style?: CSSProperties;
  block?: boolean;
  name?: string;
  ariaLabel?: string;
}

export function SpSelect({
  options,
  placeholder,
  icon,
  size = 'md',
  label,
  disabled = false,
  id,
  value,
  onChange,
  className,
  style,
  block = false,
  name,
  ariaLabel
}: SpSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const baseId = useId();
  const toggleId = id ?? `${baseId}-toggle`;
  const listId = `${baseId}-listbox`;

  const items = useMemo(() => normalizeOptions(options), [options]);
  const selectedIndex = items.findIndex((item) => item.value === value);
  const selected = selectedIndex >= 0 ? items[selectedIndex] : undefined;
  const displayLabel = selected ? selected.label : (placeholder ?? '');
  const isPlaceholder = !selected;

  const openMenu = useCallback(() => {
    if (disabled) return;
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }, [disabled, selectedIndex]);

  const selectValue = useCallback(
    (next: string) => {
      setOpen(false);
      onChange?.(next);
      toggleRef.current?.focus();
    },
    [onChange]
  );

  useEffect(() => {
    if (disabled && open) setOpen(false);
  }, [disabled, open]);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: Event) => {
      const root = rootRef.current;
      const target = event.target;
      if (root && target instanceof Node && !root.contains(target)) {
        setOpen(false);
      }
    };
    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleDocumentKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleDocumentKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const element = document.getElementById(`${baseId}-opt-${activeIndex}`);
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex, baseId]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu();
        return;
      }
      if (items.length === 0) return;
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((index) => {
        const base = index < 0 ? 0 : index;
        return (base + delta + items.length) % items.length;
      });
      return;
    }

    if (event.key === 'Home' && open) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === 'End' && open) {
      event.preventDefault();
      setActiveIndex(Math.max(0, items.length - 1));
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      if (open) {
        event.preventDefault();
        const option = items[activeIndex];
        if (option) selectValue(option.value);
      }
      // When closed, the native button click opens the menu.
    }
  };

  const control = (
    <div
      ref={rootRef}
      className={cx(
        'spui-dropdown',
        size !== 'md' && `spui-dropdown--${size}`,
        block && 'spui-w-100',
        open && 'is-open',
        !label && className
      )}
      style={!label ? style : undefined}
    >
      <button
        ref={toggleRef}
        id={toggleId}
        type="button"
        name={name}
        className="spui-dropdown__toggle"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && activeIndex >= 0 && items[activeIndex] ? `${baseId}-opt-${activeIndex}` : undefined
        }
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => {
          if (open) setOpen(false);
          else openMenu();
        }}
        onKeyDown={handleKeyDown}
      >
        {icon && <SpIcon name={icon} size={20} />}
        <span className={cx('spui-dropdown__value', isPlaceholder && 'is-placeholder')}>
          {displayLabel}
        </span>
        <SpIcon name="chevron-down" size={20} />
      </button>
      <div className="spui-dropdown__menu" id={listId} role="listbox" aria-labelledby={toggleId}>
        {items.map((item, index) => {
          const isSelected = item.value === value;
          const isActive = open && index === activeIndex;
          return (
            <button
              key={item.value}
              id={`${baseId}-opt-${index}`}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={isSelected}
              className={cx('spui-dropdown__item', isSelected && 'is-selected', isActive && 'is-active')}
              style={isActive && !isSelected ? { background: 'var(--spui-bg-subtle)', color: 'var(--spui-text-heading)' } : undefined}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectValue(item.value)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );

  if (!label) return control;

  return (
    <div className={cx('spui-field', size === 'lg' && 'spui-field--lg', className)} style={style}>
      <label className="spui-field__label" htmlFor={toggleId}>
        {label}
      </label>
      {control}
    </div>
  );
}

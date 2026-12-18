import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpTabItem {
  label: string;
  value: string;
  icon?: string;
}

export interface SpTabsProps {
  items: SpTabItem[];
  pills?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpTabs({
  items,
  pills = false,
  value,
  onChange,
  className,
  style,
  ariaLabel
}: SpTabsProps) {
  const [internalValue, setInternalValue] = useState(() => items[0]?.value ?? '');
  const controlled = value !== undefined;
  const rawActive = controlled ? value : internalValue;
  const activeValue = items.some((item) => item.value === rawActive)
    ? rawActive
    : (items[0]?.value ?? '');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (next: string) => {
    if (!controlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    const next = items[nextIndex];
    if (!next) return;
    select(next.value);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className={cx('spui-tabs', pills && 'spui-tabs--pills', className)}
      style={style}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item, index) => {
        const isActive = item.value === activeValue;
        return (
          <button
            key={item.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={cx('spui-tab', isActive && 'is-active')}
            onClick={() => select(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {item.icon && <SpIcon name={item.icon} size={20} />}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

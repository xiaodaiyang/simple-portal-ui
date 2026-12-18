import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { ControlSize } from '../types';
import { cx, normalizeOptions } from '../utils';

export interface SpSegmentedProps {
  items: Array<{ label: string; value: string } | string>;
  size?: ControlSize;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpSegmented({
  items,
  size = 'md',
  value,
  onChange,
  className,
  style,
  ariaLabel
}: SpSegmentedProps) {
  const options = normalizeOptions(items);
  const [internalValue, setInternalValue] = useState(() => options[0]?.value ?? '');
  const controlled = value !== undefined;
  const rawActive = controlled ? value : internalValue;
  const activeValue = options.some((option) => option.value === rawActive)
    ? rawActive
    : (options[0]?.value ?? '');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (next: string) => {
    if (!controlled) setInternalValue(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = options.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const next = options[nextIndex];
    if (!next) return;
    select(next.value);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className={cx('spui-segmented', size !== 'md' && `spui-segmented--${size}`, className)}
      style={style}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((option, index) => {
        const isActive = option.value === activeValue;
        return (
          <button
            key={option.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={cx('spui-segmented__item', isActive && 'is-active')}
            onClick={() => select(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

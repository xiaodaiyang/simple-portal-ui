import { useState } from 'react';
import type { CSSProperties } from 'react';
import { clamp, cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpRatingProps {
  value: number;
  max?: number;
  readonly?: boolean;
  onChange?: (value: number) => void;
  size?: 'md' | 'sm';
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpRating({
  value,
  max = 5,
  readonly = false,
  onChange,
  size = 'md',
  className,
  style,
  ariaLabel
}: SpRatingProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const clamped = clamp(value, 0, safeMax);
  const [hover, setHover] = useState<number | null>(null);
  const display = !readonly && hover !== null ? hover : clamped;
  const filled = Math.floor(display + 1e-9);
  const hasHalf = display % 1 >= 0.5;
  const positions = Array.from({ length: safeMax }, (_, index) => index + 1);

  return (
    <span
      className={cx('spui-rating', size === 'sm' && 'spui-rating--sm', className)}
      style={style}
      role={readonly ? 'img' : 'group'}
      aria-label={ariaLabel ?? `${clamped} out of ${safeMax} stars`}
    >
      {positions.map((position) => {
        const isFull = position <= filled;
        const isHalf = !isFull && hasHalf && position === filled + 1;
        return (
          <button
            key={position}
            type="button"
            className={cx('spui-rating__star', isFull && 'is-full', isHalf && 'is-half')}
            aria-label={readonly ? undefined : `${position} star${position === 1 ? '' : 's'}`}
            aria-hidden={readonly || undefined}
            aria-pressed={readonly ? undefined : clamped === position}
            disabled={readonly}
            tabIndex={readonly ? -1 : 0}
            onClick={() => {
              if (!readonly) onChange?.(position);
            }}
            onMouseEnter={() => {
              if (!readonly) setHover(position);
            }}
            onMouseLeave={() => {
              if (!readonly) setHover(null);
            }}
          >
            <SpIcon name="star" size={20} />
          </button>
        );
      })}
    </span>
  );
}

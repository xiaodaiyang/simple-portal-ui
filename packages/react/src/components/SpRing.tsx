import type { CSSProperties } from 'react';
import type { ProgressTone } from '../types';
import { clamp, cx } from '../utils';

export interface SpRingProps {
  value: number;
  size?: number;
  tone?: ProgressTone;
  label?: string;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpRing({
  value,
  size = 112,
  tone = 'primary',
  label,
  className,
  style,
  ariaLabel
}: SpRingProps) {
  const pct = clamp(value, 0, 100);
  const text = label ?? `${Math.round(pct)}%`;

  return (
    <div
      className={cx('spui-ring', tone !== 'primary' && `spui-ring--${tone}`, className)}
      style={
        {
          '--spui-ring-value': pct,
          '--spui-ring-size': `${size}px`,
          ...style
        } as CSSProperties
      }
      data-spui-ring-label={text}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-label={ariaLabel ?? `Progress ${text}`}
    />
  );
}

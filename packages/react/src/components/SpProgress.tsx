import type { CSSProperties } from 'react';
import type { ProgressTone } from '../types';
import { clamp, cx } from '../utils';

export interface SpProgressProps {
  value: number;
  tone?: ProgressTone;
  size?: 'md' | 'sm';
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpProgress({
  value,
  tone = 'primary',
  size = 'md',
  className,
  style,
  ariaLabel
}: SpProgressProps) {
  const pct = clamp(value, 0, 100);

  return (
    <div
      className={cx(
        'spui-progress',
        tone !== 'primary' && `spui-progress--${tone}`,
        size === 'sm' && 'spui-progress--sm',
        className
      )}
      style={style}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      aria-label={ariaLabel ?? 'Progress'}
    >
      <div className="spui-progress__bar" style={{ '--spui-value': `${pct}%` } as CSSProperties} />
    </div>
  );
}

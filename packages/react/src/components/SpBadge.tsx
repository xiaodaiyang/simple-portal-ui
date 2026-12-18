import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
import { cx } from '../utils';

export interface SpBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  solid?: boolean;
  dot?: boolean;
  size?: 'md' | 'sm';
}

export function SpBadge({
  tone = 'primary',
  solid = false,
  dot = false,
  size = 'sm',
  className,
  children,
  ...rest
}: SpBadgeProps) {
  return (
    <span
      {...rest}
      className={cx(
        'spui-badge',
        tone !== 'primary' && `spui-badge--${tone}`,
        solid && 'spui-badge--solid',
        dot && 'spui-badge--dot',
        size === 'md' && 'spui-badge--md',
        className
      )}
    >
      {children}
    </span>
  );
}

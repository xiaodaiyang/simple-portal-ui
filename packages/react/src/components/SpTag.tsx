import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpTagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClose'> {
  tone?: Tone;
  size?: 'lg' | 'md' | 'sm';
  closable?: boolean;
  onClose?: () => void;
  closeLabel?: string;
}

export function SpTag({
  tone = 'neutral',
  size = 'md',
  closable = false,
  onClose,
  closeLabel = 'Remove',
  className,
  children,
  ...rest
}: SpTagProps) {
  return (
    <span
      {...rest}
      className={cx(
        'spui-tag',
        tone !== 'neutral' && `spui-tag--${tone}`,
        size !== 'md' && `spui-tag--${size}`,
        className
      )}
    >
      {children}
      {closable && (
        <button type="button" className="spui-tag__close" aria-label={closeLabel} onClick={onClose}>
          <SpIcon name="close" size={12} />
        </button>
      )}
    </span>
  );
}

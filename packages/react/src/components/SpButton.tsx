import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from '../types';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconOnly?: boolean;
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit';
  children?: ReactNode;
}

export function SpButton({
  variant = 'primary',
  size = 'lg',
  icon,
  iconOnly = false,
  block = false,
  loading = false,
  disabled = false,
  type = 'button',
  className,
  children,
  ...rest
}: SpButtonProps) {
  const iconSize = size === 'sm' ? 20 : 24;
  const hasIcon = Boolean(icon);

  return (
    <button
      {...rest}
      type={type}
      className={cx(
        'spui-btn',
        `spui-btn--${variant}`,
        size !== 'lg' && `spui-btn--${size}`,
        hasIcon && !iconOnly && 'spui-btn--icon',
        iconOnly && 'spui-btn--icon-only',
        block && 'spui-btn--block',
        loading && 'is-loading',
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <SpIcon name="loader" size={iconSize} style={{ animation: 'spui-spin 0.8s linear infinite' }} />
      ) : (
        hasIcon && icon != null && <SpIcon name={icon} size={iconSize} />
      )}
      {!iconOnly && children}
      {iconOnly && !hasIcon && !loading && children}
    </button>
  );
}

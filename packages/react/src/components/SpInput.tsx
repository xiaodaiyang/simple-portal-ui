import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import type { ControlSize } from '../types';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  size?: ControlSize;
  hint?: string;
  error?: string | boolean;
  success?: boolean;
  icon?: string;
  block?: boolean;
  inputClassName?: string;
}

export function SpInput({
  label,
  size = 'md',
  hint,
  error,
  success = false,
  icon,
  block = false,
  className,
  style,
  id,
  inputClassName,
  'aria-describedby': ariaDescribedBy,
  ...rest
}: SpInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasError = Boolean(error);
  const errorText = typeof error === 'string' && error.length > 0 ? error : undefined;
  const hintId = hint && !errorText ? `${inputId}-hint` : undefined;
  const errorId = errorText ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId, ariaDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div
      className={cx(
        'spui-field',
        size === 'lg' && 'spui-field--lg',
        hasError && 'spui-field--error',
        className
      )}
      style={style}
    >
      {label && (
        <label className="spui-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <div className={cx('spui-input-wrap', block && 'spui-w-100')}>
        {icon && (
          <span className="spui-input-icon">
            <SpIcon name={icon} size={20} />
          </span>
        )}
        <input
          {...rest}
          id={inputId}
          className={cx(
            'spui-input',
            size !== 'md' && `spui-input--${size}`,
            success && 'spui-input--success',
            hasError && 'spui-input--error',
            inputClassName
          )}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
        />
      </div>
      {errorText && (
        <div className="spui-field__error" id={errorId}>
          {errorText}
        </div>
      )}
      {hintId && (
        <div className="spui-field__hint" id={hintId}>
          {hint}
        </div>
      )}
    </div>
  );
}

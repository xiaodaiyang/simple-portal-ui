import { useEffect, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpCheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'size'> {
  label?: ReactNode;
  indeterminate?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SpCheckbox({
  label,
  indeterminate = false,
  checked,
  onChange,
  disabled = false,
  className,
  style,
  ...rest
}: SpCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('spui-check', className)} style={style}>
      <input
        {...rest}
        ref={inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="spui-check__box">
        <SpIcon name="check" size={14} />
      </span>
      {label != null && <span className="spui-check__label">{label}</span>}
    </label>
  );
}

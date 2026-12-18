import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';

export interface SpRadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'value' | 'size'> {
  label?: ReactNode;
  value: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SpRadio({
  label,
  value,
  checked,
  onChange,
  disabled = false,
  className,
  style,
  ...rest
}: SpRadioProps) {
  return (
    <label className={cx('spui-radio', className)} style={style}>
      <input
        {...rest}
        type="radio"
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="spui-radio__dot" aria-hidden="true" />
      {label != null && <span className="spui-radio__label">{label}</span>}
    </label>
  );
}

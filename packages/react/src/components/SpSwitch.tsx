import type { InputHTMLAttributes, ReactNode } from 'react';
import type { ControlSize } from '../types';
import { cx } from '../utils';

export interface SpSwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'size'> {
  label?: ReactNode;
  size?: ControlSize;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SpSwitch({
  label,
  size = 'md',
  checked,
  onChange,
  disabled = false,
  className,
  style,
  ...rest
}: SpSwitchProps) {
  return (
    <label
      className={cx('spui-switch', size !== 'md' && `spui-switch--${size}`, className)}
      style={style}
    >
      <input
        {...rest}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
      <span className="spui-switch__track" aria-hidden="true" />
      {label != null && <span className="spui-switch__label">{label}</span>}
    </label>
  );
}

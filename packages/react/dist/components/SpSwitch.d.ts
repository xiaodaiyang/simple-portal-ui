import type { InputHTMLAttributes, ReactNode } from 'react';
import type { ControlSize } from '../types';
export interface SpSwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'size'> {
    label?: ReactNode;
    size?: ControlSize;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
}
export declare function SpSwitch({ label, size, checked, onChange, disabled, className, style, ...rest }: SpSwitchProps): import("react").JSX.Element;

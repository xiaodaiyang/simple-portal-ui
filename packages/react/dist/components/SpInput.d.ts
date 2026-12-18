import type { InputHTMLAttributes } from 'react';
import type { ControlSize } from '../types';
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
export declare function SpInput({ label, size, hint, error, success, icon, block, className, style, id, inputClassName, 'aria-describedby': ariaDescribedBy, ...rest }: SpInputProps): import("react").JSX.Element;

import type { InputHTMLAttributes, ReactNode } from 'react';
export interface SpCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'size'> {
    label?: ReactNode;
    indeterminate?: boolean;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
}
export declare function SpCheckbox({ label, indeterminate, checked, onChange, disabled, className, style, ...rest }: SpCheckboxProps): import("react").JSX.Element;

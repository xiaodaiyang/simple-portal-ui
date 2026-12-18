import type { InputHTMLAttributes, ReactNode } from 'react';
export interface SpRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'value' | 'size'> {
    label?: ReactNode;
    value: string;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
}
export declare function SpRadio({ label, value, checked, onChange, disabled, className, style, ...rest }: SpRadioProps): import("react").JSX.Element;

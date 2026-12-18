import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from '../types';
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
export declare function SpButton({ variant, size, icon, iconOnly, block, loading, disabled, type, className, children, ...rest }: SpButtonProps): import("react").JSX.Element;

import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
export interface SpAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
    tone?: Tone;
    light?: boolean;
    dismissible?: boolean;
    onDismiss?: () => void;
    closeLabel?: string;
}
export declare function SpAlert({ tone, light, dismissible, onDismiss, closeLabel, className, children, ...rest }: SpAlertProps): import("react").JSX.Element | null;

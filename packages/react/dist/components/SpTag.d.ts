import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
export interface SpTagProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClose'> {
    tone?: Tone;
    size?: 'lg' | 'md' | 'sm';
    closable?: boolean;
    onClose?: () => void;
    closeLabel?: string;
}
export declare function SpTag({ tone, size, closable, onClose, closeLabel, className, children, ...rest }: SpTagProps): import("react").JSX.Element;

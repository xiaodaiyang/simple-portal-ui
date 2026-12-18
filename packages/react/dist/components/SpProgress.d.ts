import type { CSSProperties } from 'react';
import type { ProgressTone } from '../types';
export interface SpProgressProps {
    value: number;
    tone?: ProgressTone;
    size?: 'md' | 'sm';
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpProgress({ value, tone, size, className, style, ariaLabel }: SpProgressProps): import("react").JSX.Element;

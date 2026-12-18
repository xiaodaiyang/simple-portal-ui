import type { CSSProperties } from 'react';
import type { ProgressTone } from '../types';
export interface SpRingProps {
    value: number;
    size?: number;
    tone?: ProgressTone;
    label?: string;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpRing({ value, size, tone, label, className, style, ariaLabel }: SpRingProps): import("react").JSX.Element;

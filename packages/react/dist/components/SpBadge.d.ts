import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
export interface SpBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: Tone;
    solid?: boolean;
    dot?: boolean;
    size?: 'md' | 'sm';
}
export declare function SpBadge({ tone, solid, dot, size, className, children, ...rest }: SpBadgeProps): import("react").JSX.Element;

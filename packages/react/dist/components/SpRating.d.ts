import type { CSSProperties } from 'react';
export interface SpRatingProps {
    value: number;
    max?: number;
    readonly?: boolean;
    onChange?: (value: number) => void;
    size?: 'md' | 'sm';
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpRating({ value, max, readonly, onChange, size, className, style, ariaLabel }: SpRatingProps): import("react").JSX.Element;

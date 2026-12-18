import type { CSSProperties } from 'react';
import type { ControlSize } from '../types';
export interface SpSegmentedProps {
    items: Array<{
        label: string;
        value: string;
    } | string>;
    size?: ControlSize;
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpSegmented({ items, size, value, onChange, className, style, ariaLabel }: SpSegmentedProps): import("react").JSX.Element;

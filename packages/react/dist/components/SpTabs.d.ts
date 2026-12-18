import type { CSSProperties } from 'react';
export interface SpTabItem {
    label: string;
    value: string;
    icon?: string;
}
export interface SpTabsProps {
    items: SpTabItem[];
    pills?: boolean;
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpTabs({ items, pills, value, onChange, className, style, ariaLabel }: SpTabsProps): import("react").JSX.Element;

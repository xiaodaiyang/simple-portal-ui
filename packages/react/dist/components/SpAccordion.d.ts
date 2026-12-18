import type { CSSProperties, ReactNode } from 'react';
export interface SpAccordionItem {
    title: string;
    content: ReactNode;
}
export interface SpAccordionProps {
    items: SpAccordionItem[];
    single?: boolean;
    modelValue?: number[] | number;
    defaultValue?: number[] | number;
    onChange?: (openIndexes: number[]) => void;
    className?: string;
    style?: CSSProperties;
}
export declare function SpAccordion({ items, single, modelValue, defaultValue, onChange, className, style }: SpAccordionProps): import("react").JSX.Element;

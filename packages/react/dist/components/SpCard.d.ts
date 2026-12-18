import type { HTMLAttributes, ReactNode } from 'react';
export interface SpCardProps extends HTMLAttributes<HTMLElement> {
    title?: string;
    subtitle?: string;
    flat?: boolean;
    bordered?: boolean;
    borderedShadow?: boolean;
    pad?: 'sm' | 'md' | 'lg';
    header?: ReactNode;
}
export declare function SpCard({ title, subtitle, flat, bordered, borderedShadow, pad, header, className, children, ...rest }: SpCardProps): import("react").JSX.Element;

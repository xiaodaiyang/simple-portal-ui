import type { CSSProperties, ReactNode } from 'react';
export interface SpModalProps {
    open: boolean;
    title?: string;
    subtitle?: string;
    size?: number | string;
    onClose?: () => void;
    footer?: ReactNode;
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpModal({ open, title, subtitle, size, onClose, footer, children, className, style, ariaLabel }: SpModalProps): import("react").ReactPortal | null;

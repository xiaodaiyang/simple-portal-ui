import type { CSSProperties } from 'react';
export type PaginationToken = number | 'ellipsis-start' | 'ellipsis-end';
/**
 * Builds the visible page tokens. Up to seven pages are shown in full;
 * longer ranges collapse into first, last and a window around the current page.
 */
export declare function buildPaginationTokens(page: number, pageCount: number): PaginationToken[];
export interface SpPaginationProps {
    page: number;
    pageCount: number;
    onChange?: (page: number) => void;
    className?: string;
    style?: CSSProperties;
    ariaLabel?: string;
}
export declare function SpPagination({ page, pageCount, onChange, className, style, ariaLabel }: SpPaginationProps): import("react").JSX.Element;

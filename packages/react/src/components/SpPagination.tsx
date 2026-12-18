import type { CSSProperties } from 'react';
import { clamp, cx } from '../utils';
import { SpIcon } from './SpIcon';

export type PaginationToken = number | 'ellipsis-start' | 'ellipsis-end';

/**
 * Builds the visible page tokens. Up to seven pages are shown in full;
 * longer ranges collapse into first, last and a window around the current page.
 */
export function buildPaginationTokens(page: number, pageCount: number): PaginationToken[] {
  if (pageCount <= 0) return [];
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }
  if (page <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-end', pageCount];
  }
  if (page >= pageCount - 3) {
    return [1, 'ellipsis-start', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
  }
  return [1, 'ellipsis-start', page - 1, page, page + 1, 'ellipsis-end', pageCount];
}

export interface SpPaginationProps {
  page: number;
  pageCount: number;
  onChange?: (page: number) => void;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

export function SpPagination({
  page,
  pageCount,
  onChange,
  className,
  style,
  ariaLabel = 'Pagination'
}: SpPaginationProps) {
  const total = Math.max(1, Math.floor(pageCount));
  const current = clamp(Math.floor(page), 1, total);
  const tokens = buildPaginationTokens(current, total);

  const go = (next: number) => {
    const target = clamp(next, 1, total);
    if (target !== current) onChange?.(target);
  };

  return (
    <nav className={cx('spui-pagination', className)} style={style} aria-label={ariaLabel}>
      <button
        type="button"
        className="spui-page-btn"
        aria-label="Previous page"
        disabled={current <= 1}
        onClick={() => go(current - 1)}
      >
        <SpIcon name="chevron-left" size={18} />
      </button>
      {tokens.map((token, index) =>
        typeof token === 'number' ? (
          <button
            key={token}
            type="button"
            className={cx('spui-page-btn', token === current && 'is-active')}
            aria-current={token === current ? 'page' : undefined}
            aria-label={`Page ${token}`}
            onClick={() => go(token)}
          >
            {token}
          </button>
        ) : (
          <span
            key={`${token}-${index}`}
            className="spui-page-btn spui-page-btn--ellipsis"
            aria-hidden="true"
          >
            &hellip;
          </span>
        )
      )}
      <button
        type="button"
        className="spui-page-btn"
        aria-label="Next page"
        disabled={current >= total}
        onClick={() => go(current + 1)}
      >
        <SpIcon name="chevron-right" size={18} />
      </button>
    </nav>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';

export interface SpCardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  flat?: boolean;
  bordered?: boolean;
  borderedShadow?: boolean;
  pad?: 'sm' | 'md' | 'lg';
  header?: ReactNode;
}

export function SpCard({
  title,
  subtitle,
  flat = false,
  bordered = false,
  borderedShadow = false,
  pad = 'md',
  header,
  className,
  children,
  ...rest
}: SpCardProps) {
  const hasHeader = title != null || subtitle != null || header != null;

  return (
    <section
      {...rest}
      className={cx(
        'spui-card',
        flat && 'spui-card--flat',
        bordered && 'spui-card--bordered',
        borderedShadow && 'spui-card--bordered-shadow',
        pad === 'sm' && 'spui-card--pad-sm',
        pad === 'lg' && 'spui-card--pad-lg',
        className
      )}
    >
      {hasHeader && (
        <div className="spui-card__header">
          <div>
            {title != null && <h2 className="spui-card__title">{title}</h2>}
            {subtitle != null && <div className="spui-card__subtitle">{subtitle}</div>}
          </div>
          {header}
        </div>
      )}
      {children}
    </section>
  );
}

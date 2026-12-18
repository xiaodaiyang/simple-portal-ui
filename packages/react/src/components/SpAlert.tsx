import { useState } from 'react';
import type { HTMLAttributes } from 'react';
import type { Tone } from '../types';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

const ALERT_ICONS: Record<Tone, string> = {
  primary: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'info'
};

export interface SpAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  tone?: Tone;
  light?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
  closeLabel?: string;
}

export function SpAlert({
  tone = 'primary',
  light = false,
  dismissible = false,
  onDismiss,
  closeLabel = 'Dismiss',
  className,
  children,
  ...rest
}: SpAlertProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      {...rest}
      role="status"
      className={cx('spui-alert', light && 'spui-alert--light', `spui-alert--${tone}`, className)}
    >
      <SpIcon name={ALERT_ICONS[tone]} size={20} />
      <span className="spui-alert__text">{children}</span>
      {dismissible && (
        <button
          type="button"
          className="spui-alert__close"
          aria-label={closeLabel}
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
        >
          <SpIcon name="close" size={18} />
        </button>
      )}
    </div>
  );
}

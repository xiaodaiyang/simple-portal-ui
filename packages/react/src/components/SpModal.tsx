import { useEffect, useId, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const BODY_LOCK_CLASS = 'spui-modal-open';

let openModalCount = 0;

function lockBodyScroll(): void {
  openModalCount += 1;
  document.body.classList.add(BODY_LOCK_CLASS);
}

function unlockBodyScroll(): void {
  openModalCount = Math.max(0, openModalCount - 1);
  if (openModalCount === 0) document.body.classList.remove(BODY_LOCK_CLASS);
}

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

export function SpModal({
  open,
  title,
  subtitle,
  size,
  onClose,
  footer,
  children,
  className,
  style,
  ariaLabel
}: SpModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockBodyScroll();

    const dialog = dialogRef.current;
    const initialFocus =
      dialog?.querySelector<HTMLElement>('[data-autofocus]') ??
      dialog?.querySelector<HTMLElement>(
        '.spui-modal__body input:not([disabled]):not([type="hidden"]), .spui-modal__body select:not([disabled]), .spui-modal__body textarea:not([disabled])'
      ) ??
      dialog?.querySelector<HTMLElement>(FOCUSABLE) ??
      dialog;
    initialFocus?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialogElement = dialogRef.current;
      if (!dialogElement) return;
      const focusable = Array.from(dialogElement.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) {
        event.preventDefault();
        dialogElement.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialogElement.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogElement.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      unlockBodyScroll();
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const dialogStyle: CSSProperties | undefined =
    size !== undefined
      ? { width: '100%', maxWidth: typeof size === 'number' ? `${size}px` : size, ...style }
      : style;

  const handleClose = () => onCloseRef.current?.();

  const content = (
    <div className="spui-modal is-open">
      <div className="spui-modal__overlay" onClick={handleClose} />
      <div
        ref={dialogRef}
        className={cx('spui-modal__dialog', className)}
        style={dialogStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : (ariaLabel ?? 'Dialog')}
        tabIndex={-1}
      >
        <div className="spui-modal__header">
          <div>
            {title && (
              <h2 className="spui-modal__title" id={titleId}>
                {title}
              </h2>
            )}
            {subtitle && <div className="spui-modal__subtitle">{subtitle}</div>}
          </div>
          <button type="button" className="spui-modal__close" aria-label="Close" onClick={handleClose}>
            <SpIcon name="close" size={22} />
          </button>
        </div>
        <div className="spui-modal__body">{children}</div>
        {footer ? <div className="spui-modal__footer">{footer}</div> : null}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ToastOptions, ToastType } from '../types';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

const DEFAULT_DURATION = 3200;
const LEAVE_DURATION = 180;

const TOAST_ICONS: Record<ToastType, string> = {
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'info'
};

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  icon: string;
  leaving: boolean;
}

interface TimerEntry {
  auto?: ReturnType<typeof setTimeout>;
  remove?: ReturnType<typeof setTimeout>;
}

export interface ToastContextValue {
  toast: (message: string, options?: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children?: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, TimerEntry>());

  const clearTimer = useCallback((id: number, key: keyof TimerEntry) => {
    const entry = timers.current.get(id);
    if (!entry) return;
    const handle = entry[key];
    if (handle !== undefined) {
      clearTimeout(handle);
      entry[key] = undefined;
    }
  }, []);

  const remove = useCallback((id: number) => {
    const entry = timers.current.get(id);
    if (entry?.remove !== undefined) clearTimeout(entry.remove);
    if (entry?.auto !== undefined) clearTimeout(entry.auto);
    timers.current.delete(id);
    setToasts((list) => list.filter((item) => item.id !== id));
  }, []);

  const dismiss = useCallback(
    (id: number) => {
      clearTimer(id, 'auto');
      setToasts((list) => {
        if (!list.some((item) => item.id === id && !item.leaving)) return list;
        return list.map((item) => (item.id === id ? { ...item, leaving: true } : item));
      });
      const entry = timers.current.get(id);
      if (entry) {
        if (entry.remove !== undefined) clearTimeout(entry.remove);
        entry.remove = setTimeout(() => remove(id), LEAVE_DURATION);
      } else {
        setTimeout(() => remove(id), LEAVE_DURATION);
      }
    },
    [clearTimer, remove]
  );

  const toast = useCallback(
    (message: string, options: ToastOptions = {}) => {
      const id = ++nextId.current;
      const type: ToastType = options.type ?? 'success';
      const item: ToastItem = {
        id,
        message,
        type,
        icon: options.icon ?? TOAST_ICONS[type],
        leaving: false
      };
      setToasts((list) => [...list, item]);

      const entry: TimerEntry = {};
      timers.current.set(id, entry);
      const duration = options.duration === undefined ? DEFAULT_DURATION : options.duration;
      if (duration > 0) {
        entry.auto = setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  useEffect(
    () => () => {
      timers.current.forEach((entry) => {
        if (entry.auto !== undefined) clearTimeout(entry.auto);
        if (entry.remove !== undefined) clearTimeout(entry.remove);
      });
      timers.current.clear();
    },
    []
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  const stack = (
    <div className="spui-toast-stack" aria-live="polite">
      {toasts.map((item) => (
        <div
          key={item.id}
          className={cx('spui-toast', 'spui-toast--light', `spui-toast--${item.type}`, item.leaving && 'is-leaving')}
          role="status"
        >
          <span className="spui-toast__icon" style={{ display: 'inline-flex', flex: 'none' }}>
            <SpIcon name={item.icon} size={20} />
          </span>
          <span className="spui-toast__text">{item.message}</span>
          <button
            type="button"
            className="spui-toast__close"
            aria-label="Dismiss"
            onClick={() => dismiss(item.id)}
          >
            <SpIcon name="close" size={18} />
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== 'undefined' ? createPortal(stack, document.body) : stack}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return context;
}

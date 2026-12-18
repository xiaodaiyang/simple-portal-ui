import type { ToastItem, ToastOptions, ToastType } from '../types';

const DEFAULT_DURATION = 3200;
const LEAVE_DURATION = 180;

const DEFAULT_ICONS: Record<ToastType, string> = {
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'info'
};

class ToastStore {
  items = $state<ToastItem[]>([]);
  #nextId = 0;
  #timers = new Map<number, ReturnType<typeof setTimeout>>();

  push(message: string, options: ToastOptions = {}): number {
    const type: ToastType = options.type ?? 'success';
    const id = ++this.#nextId;
    const item: ToastItem = {
      id,
      message,
      type,
      icon: options.icon ?? DEFAULT_ICONS[type],
      leaving: false
    };
    this.items = [...this.items, item];

    const duration = options.duration === undefined ? DEFAULT_DURATION : options.duration;
    if (duration > 0) {
      this.#timers.set(
        id,
        setTimeout(() => this.dismiss(id), duration)
      );
    }
    return id;
  }

  dismiss(id: number): void {
    const item = this.items.find((entry) => entry.id === id);
    if (!item || item.leaving) return;

    const timer = this.#timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.#timers.delete(id);
    }

    this.items = this.items.map((entry) => (entry.id === id ? { ...entry, leaving: true } : entry));
    setTimeout(() => {
      this.items = this.items.filter((entry) => entry.id !== id);
    }, LEAVE_DURATION);
  }

  clear(): void {
    for (const timer of this.#timers.values()) clearTimeout(timer);
    this.#timers.clear();
    this.items = [];
  }
}

export const toastStore = new ToastStore();

/**
 * Show a toast notification. Render `<SpToastHost />` once in the application
 * so queued toasts are displayed.
 */
export function toast(message: string, options: ToastOptions = {}): number {
  return toastStore.push(message, options);
}

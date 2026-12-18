import { getCurrentInstance, h, inject, reactive, render, type InjectionKey } from 'vue';
import SpToastStack from '../components/SpToastStack.vue';
import type { SpToastApi, SpToastEntry, SpToastOptions, SpToastType } from '../types';

const DEFAULT_DURATION = 3200;
const LEAVE_DURATION = 180;

const TOAST_ICONS: Record<SpToastType, string> = {
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'info'
};

export const TOAST_INJECTION_KEY: InjectionKey<SpToastApi> = Symbol('spui-toast');

export interface SpToastStore {
  toasts: SpToastEntry[];
  api: SpToastApi;
  dismiss: (id: number) => void;
  dispose: () => void;
}

export function createToastStore(): SpToastStore {
  const toasts = reactive<SpToastEntry[]>([]);
  const dismissTimers = new Map<number, ReturnType<typeof setTimeout>>();
  const leaveTimers = new Map<number, ReturnType<typeof setTimeout>>();
  let sequence = 0;

  function clearDismissTimer(id: number): void {
    const timer = dismissTimers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      dismissTimers.delete(id);
    }
  }

  function clearLeaveTimer(id: number): void {
    const timer = leaveTimers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      leaveTimers.delete(id);
    }
  }

  function remove(id: number): void {
    const index = toasts.findIndex((entry) => entry.id === id);
    if (index >= 0) toasts.splice(index, 1);
    clearLeaveTimer(id);
    clearDismissTimer(id);
  }

  function dismiss(id: number): void {
    const entry = toasts.find((item) => item.id === id);
    if (!entry || entry.leaving) return;
    clearDismissTimer(id);
    entry.leaving = true;
    const timer = setTimeout(() => remove(id), LEAVE_DURATION);
    leaveTimers.set(id, timer);
  }

  function toast(message: string, options: SpToastOptions = {}): void {
    const type: SpToastType = options.type ?? 'success';
    const duration = options.duration === undefined ? DEFAULT_DURATION : options.duration;
    const entry: SpToastEntry = {
      id: ++sequence,
      message,
      type,
      icon: options.icon ?? TOAST_ICONS[type] ?? 'check-circle',
      leaving: false
    };
    toasts.push(entry);
    if (duration > 0) {
      const timer = setTimeout(() => dismiss(entry.id), duration);
      dismissTimers.set(entry.id, timer);
    }
  }

  function dispose(): void {
    dismissTimers.forEach((timer) => clearTimeout(timer));
    leaveTimers.forEach((timer) => clearTimeout(timer));
    dismissTimers.clear();
    leaveTimers.clear();
    toasts.splice(0, toasts.length);
  }

  return {
    toasts,
    api: { toast },
    dismiss,
    dispose
  };
}

const fallbackStore = createToastStore();
export const fallbackToastStore = fallbackStore;
let hostMounted = false;

/**
 * Mounts the shared toast stack on document.body once. Used by `SpuiPlugin`
 * so that `app.use(SpuiPlugin)` plus `useToast()` works without a provider.
 */
export function ensureToastHost(): void {
  if (hostMounted || typeof document === 'undefined') return;
  hostMounted = true;
  const container = document.createElement('div');
  container.setAttribute('data-spui-toast-host', '');
  document.body.appendChild(container);
  render(
    h(SpToastStack, {
      toasts: fallbackStore.toasts,
      onDismiss: (id: number) => fallbackStore.dismiss(id)
    }),
    container
  );
}

export function useToast(): SpToastApi {
  const injected = getCurrentInstance() ? inject(TOAST_INJECTION_KEY, null) : null;
  return injected ?? fallbackStore.api;
}

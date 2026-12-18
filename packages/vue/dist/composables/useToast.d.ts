import { type InjectionKey } from 'vue';
import type { SpToastApi, SpToastEntry } from '../types';
export declare const TOAST_INJECTION_KEY: InjectionKey<SpToastApi>;
export interface SpToastStore {
    toasts: SpToastEntry[];
    api: SpToastApi;
    dismiss: (id: number) => void;
    dispose: () => void;
}
export declare function createToastStore(): SpToastStore;
export declare const fallbackToastStore: SpToastStore;
/**
 * Mounts the shared toast stack on document.body once. Used by `SpuiPlugin`
 * so that `app.use(SpuiPlugin)` plus `useToast()` works without a provider.
 */
export declare function ensureToastHost(): void;
export declare function useToast(): SpToastApi;

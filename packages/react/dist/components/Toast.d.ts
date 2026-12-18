import type { ReactNode } from 'react';
import type { ToastOptions } from '../types';
export interface ToastContextValue {
    toast: (message: string, options?: ToastOptions) => number;
    dismiss: (id: number) => void;
}
export interface ToastProviderProps {
    children?: ReactNode;
}
export declare function ToastProvider({ children }: ToastProviderProps): import("react").JSX.Element;
export declare function useToast(): ToastContextValue;

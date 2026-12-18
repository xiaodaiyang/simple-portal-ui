import type { Component } from 'svelte';
import type {
  SpIconProps,
  SpButtonProps,
  SpInputProps,
  SpSelectProps,
  SpCheckboxProps,
  SpRadioProps,
  SpSwitchProps,
  SpSegmentedProps,
  SpTabsProps,
  SpAccordionProps,
  SpModalProps,
  SpPaginationProps,
  SpRatingProps,
  SpProgressProps,
  SpRingProps,
  SpBadgeProps,
  SpTagProps,
  SpAvatarProps,
  SpCardProps,
  SpAlertProps,
  SpToastHostProps,
  ToastOptions,
  ToastStoreApi
} from './types';

export * from './types';

export declare const SpIcon: Component<SpIconProps>;
export declare const SpButton: Component<SpButtonProps>;
export declare const SpInput: Component<SpInputProps>;
export declare const SpSelect: Component<SpSelectProps>;
export declare const SpCheckbox: Component<SpCheckboxProps>;
export declare const SpRadio: Component<SpRadioProps>;
export declare const SpSwitch: Component<SpSwitchProps>;
export declare const SpSegmented: Component<SpSegmentedProps>;
export declare const SpTabs: Component<SpTabsProps>;
export declare const SpAccordion: Component<SpAccordionProps>;
export declare const SpModal: Component<SpModalProps>;
export declare const SpPagination: Component<SpPaginationProps>;
export declare const SpRating: Component<SpRatingProps>;
export declare const SpProgress: Component<SpProgressProps>;
export declare const SpRing: Component<SpRingProps>;
export declare const SpBadge: Component<SpBadgeProps>;
export declare const SpTag: Component<SpTagProps>;
export declare const SpAvatar: Component<SpAvatarProps>;
export declare const SpCard: Component<SpCardProps>;
export declare const SpAlert: Component<SpAlertProps>;
export declare const SpToastHost: Component<SpToastHostProps>;

/** Reactive toast store backing `<SpToastHost />`. */
export declare const toastStore: ToastStoreApi;

/** Push a toast notification. Render `<SpToastHost />` once in the application. */
export declare function toast(message: string, options?: ToastOptions): number;

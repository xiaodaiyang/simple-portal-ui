export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'white'
  | 'destructive'
  | 'destructive-secondary'
  | 'ghost'
  | 'link';

export type ButtonSize = 'lg' | 'md' | 'sm';

export type ControlSize = 'lg' | 'md' | 'sm';

export type Tone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

export interface SelectOption {
  label: string;
  value: string;
}

export type SelectOptionInput = string | SelectOption;

export type AvatarTone = 'blue' | 'grey' | 'green' | 'red' | 'yellow' | 'purple' | 'cyan';

export type AvatarSize = 24 | 36 | 48 | 72 | 96 | 120;

export type ProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'grey';

export type ToastType = 'success' | 'warning' | 'danger' | 'neutral';

export interface ToastOptions {
  type?: ToastType;
  duration?: number;
  icon?: string;
}

import type { Snippet } from 'svelte';
export type ButtonVariant = 'primary' | 'secondary' | 'white' | 'destructive' | 'destructive-secondary' | 'ghost' | 'link';
export type ComponentSize = 'lg' | 'md' | 'sm';
export type BadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type TagTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type AlertTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type ProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'grey';
export type RingTone = ProgressTone;
export type AvatarTone = 'blue' | 'grey' | 'green' | 'red' | 'yellow' | 'purple' | 'cyan';
export type AvatarSize = 24 | 36 | 48 | 72 | 96 | 120;
export type ToastType = 'success' | 'warning' | 'danger' | 'neutral';
export type SelectOption = string | {
    label: string;
    value: string;
};
export type SegmentedItem = string | {
    label: string;
    value: string;
};
export interface TabItem {
    label: string;
    value: string;
    icon?: string;
}
export interface AccordionItem {
    title: string;
    content: string;
}
export type AccordionValue = number[] | number;
export interface ToastOptions {
    /** Visual tone of the toast. Defaults to `success`. */
    type?: ToastType;
    /** Auto-dismiss delay in milliseconds. Defaults to 3200. Use 0 to keep the toast open. */
    duration?: number;
    /** Icon name overriding the tone default. */
    icon?: string;
}
export interface ToastItem {
    id: number;
    message: string;
    type: ToastType;
    icon: string;
    leaving: boolean;
}
export interface ToastStoreApi {
    readonly items: ToastItem[];
    push(message: string, options?: ToastOptions): number;
    dismiss(id: number): void;
    clear(): void;
}
export interface SpIconProps {
    name: string;
    size?: number;
    class?: string;
}
export interface SpButtonProps {
    variant?: ButtonVariant;
    size?: ComponentSize;
    icon?: string;
    iconOnly?: boolean;
    block?: boolean;
    loading?: boolean;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    id?: string;
    name?: string;
    value?: string;
    form?: string;
    title?: string;
    'aria-label'?: string;
    'aria-expanded'?: boolean;
    'aria-haspopup'?: boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
    'aria-controls'?: string;
    class?: string;
    style?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
}
export interface SpInputProps {
    label?: string;
    size?: ComponentSize;
    type?: string;
    value?: string;
    placeholder?: string;
    hint?: string;
    error?: string | boolean;
    success?: boolean;
    icon?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    fullWidth?: boolean;
    autocomplete?: string;
    inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
    min?: string | number;
    max?: string | number;
    step?: string | number;
    maxlength?: number;
    'aria-label'?: string;
    class?: string;
    style?: string;
    oninput?: (value: string, event: Event) => void;
    onchange?: (value: string, event: Event) => void;
    onkeydown?: (event: KeyboardEvent) => void;
    onfocus?: (event: FocusEvent) => void;
    onblur?: (event: FocusEvent) => void;
}
export interface SpSelectProps {
    options?: SelectOption[];
    value?: string;
    placeholder?: string;
    icon?: string;
    size?: ComponentSize;
    label?: string;
    disabled?: boolean;
    id?: string;
    fullWidth?: boolean;
    class?: string;
    style?: string;
    'aria-label'?: string;
    onchange?: (value: string) => void;
}
export interface SpCheckboxProps {
    checked?: boolean;
    label?: string;
    disabled?: boolean;
    indeterminate?: boolean;
    id?: string;
    name?: string;
    value?: string;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (checked: boolean, event: Event) => void;
}
export interface SpRadioProps {
    checked?: boolean;
    label?: string;
    name?: string;
    value: string;
    disabled?: boolean;
    id?: string;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (checked: boolean, event: Event) => void;
}
export interface SpSwitchProps {
    checked?: boolean;
    label?: string;
    size?: ComponentSize;
    disabled?: boolean;
    id?: string;
    name?: string;
    value?: string;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (checked: boolean, event: Event) => void;
}
export interface SpSegmentedProps {
    items?: SegmentedItem[];
    value?: string;
    size?: ComponentSize;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (value: string) => void;
}
export interface SpTabsProps {
    items?: TabItem[];
    value?: string;
    pills?: boolean;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (value: string) => void;
}
export interface SpAccordionProps {
    items?: AccordionItem[];
    single?: boolean;
    value?: AccordionValue;
    class?: string;
    style?: string;
    onchange?: (openIndexes: number[]) => void;
}
export interface SpModalProps {
    open?: boolean;
    title?: string;
    subtitle?: string;
    size?: number | string;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onclose?: () => void;
    children?: Snippet;
    footer?: Snippet;
}
export interface SpPaginationProps {
    page?: number;
    pageCount?: number;
    'aria-label'?: string;
    class?: string;
    style?: string;
    onchange?: (page: number) => void;
}
export interface SpRatingProps {
    value?: number;
    max?: number;
    readonly?: boolean;
    size?: 'md' | 'sm';
    label?: string;
    class?: string;
    style?: string;
    onchange?: (value: number) => void;
}
export interface SpProgressProps {
    value?: number;
    tone?: ProgressTone;
    size?: 'md' | 'sm';
    class?: string;
    style?: string;
}
export interface SpRingProps {
    value?: number;
    size?: number;
    tone?: RingTone;
    label?: string;
    class?: string;
    style?: string;
}
export interface SpBadgeProps {
    tone?: BadgeTone;
    solid?: boolean;
    dot?: boolean;
    size?: 'md' | 'sm';
    class?: string;
    style?: string;
    children?: Snippet;
}
export interface SpTagProps {
    tone?: TagTone;
    size?: 'lg' | 'md' | 'sm';
    closable?: boolean;
    closeLabel?: string;
    class?: string;
    style?: string;
    onclose?: () => void;
    children?: Snippet;
}
export interface SpAvatarProps {
    name?: string;
    tone?: AvatarTone;
    size?: AvatarSize;
    icon?: string;
    class?: string;
    style?: string;
}
export interface SpCardProps {
    title?: string;
    subtitle?: string;
    flat?: boolean;
    bordered?: boolean;
    borderedShadow?: boolean;
    pad?: 'sm' | 'md' | 'lg';
    id?: string;
    class?: string;
    style?: string;
    children?: Snippet;
    header?: Snippet;
    actions?: Snippet;
}
export interface SpAlertProps {
    tone?: AlertTone;
    light?: boolean;
    dismissible?: boolean;
    class?: string;
    style?: string;
    ondismiss?: () => void;
    children?: Snippet;
}
export interface SpToastHostProps {
    class?: string;
    style?: string;
}

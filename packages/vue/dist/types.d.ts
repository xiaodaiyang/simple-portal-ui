export type SpButtonVariant = 'primary' | 'secondary' | 'white' | 'destructive' | 'destructive-secondary' | 'ghost' | 'link';
export type SpSize = 'lg' | 'md' | 'sm';
export type SpTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
export type SpProgressTone = 'primary' | 'success' | 'warning' | 'danger' | 'grey';
export type SpAvatarTone = 'blue' | 'grey' | 'green' | 'red' | 'yellow' | 'purple' | 'cyan';
export type SpAvatarSize = 24 | 36 | 48 | 72 | 96 | 120;
export type SpSelectOption = string | {
    label: string;
    value: string;
};
export interface SpNormalizedOption {
    label: string;
    value: string;
}
export interface SpSegmentedItem {
    label: string;
    value: string;
}
export interface SpTabItem {
    label: string;
    value: string;
    icon?: string;
}
export interface SpAccordionItem {
    title: string;
    content: string;
}
export type SpToastType = 'success' | 'warning' | 'danger' | 'neutral';
export interface SpToastOptions {
    type?: SpToastType;
    duration?: number;
    icon?: string;
}
export interface SpToastApi {
    toast: (message: string, options?: SpToastOptions) => void;
}
export interface SpToastEntry {
    id: number;
    message: string;
    type: SpToastType;
    icon: string;
    leaving: boolean;
}

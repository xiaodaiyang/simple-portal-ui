import type { SpSelectOption, SpSize } from '../types';
type __VLS_Props = {
    options: SpSelectOption[];
    placeholder?: string;
    icon?: string;
    size?: SpSize;
    label?: string;
    disabled?: boolean;
    id?: string;
    ariaLabel?: string;
};
type __VLS_ModelProps = {
    modelValue?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (value: string) => any;
    "update:modelValue": (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    onChange?: ((value: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    size: SpSize;
    modelValue: string;
    disabled: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

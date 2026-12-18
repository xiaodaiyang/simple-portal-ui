import type { SpSize } from '../types';
type InputValue = string | number;
type __VLS_Props = {
    label?: string;
    size?: SpSize;
    type?: string;
    placeholder?: string;
    hint?: string;
    error?: string | boolean;
    success?: boolean;
    icon?: string;
    disabled?: boolean;
    readonly?: boolean;
    name?: string;
    id?: string;
    ariaLabel?: string;
};
type __VLS_ModelProps = {
    modelValue?: InputValue;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    input: (value: InputValue) => any;
    change: (value: InputValue) => any;
    "update:modelValue": (value: InputValue) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    onInput?: ((value: InputValue) => any) | undefined;
    onChange?: ((value: InputValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: InputValue) => any) | undefined;
}>, {
    size: SpSize;
    success: boolean;
    type: string;
    modelValue: InputValue;
    disabled: boolean;
    error: string | boolean;
    readonly: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

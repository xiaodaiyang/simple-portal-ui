import type { SpAccordionItem } from '../types';
type __VLS_Props = {
    items: SpAccordionItem[];
    single?: boolean;
};
type __VLS_ModelProps = {
    modelValue?: number[] | number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (openIndexes: number[]) => any;
    "update:modelValue": (value: number | number[] | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    onChange?: ((openIndexes: number[]) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number | number[] | undefined) => any) | undefined;
}>, {
    single: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;

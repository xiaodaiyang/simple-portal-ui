import type { CSSProperties } from 'react';
import type { ControlSize, SelectOptionInput } from '../types';
export interface SpSelectProps {
    options: SelectOptionInput[];
    placeholder?: string;
    icon?: string;
    size?: ControlSize;
    label?: string;
    disabled?: boolean;
    id?: string;
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
    style?: CSSProperties;
    block?: boolean;
    name?: string;
    ariaLabel?: string;
}
export declare function SpSelect({ options, placeholder, icon, size, label, disabled, id, value, onChange, className, style, block, name, ariaLabel }: SpSelectProps): import("react").JSX.Element;

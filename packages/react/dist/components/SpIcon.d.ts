import type { CSSProperties } from 'react';
export interface SpIconProps {
    name: string;
    size?: number;
    className?: string;
    style?: CSSProperties;
}
/**
 * Renders an inline SVG from the shared icon map. Unknown names fall back to
 * the `dot` glyph, and brand glyphs receive the solid fill modifier.
 */
export declare function SpIcon({ name, size, className, style }: SpIconProps): import("react").JSX.Element;

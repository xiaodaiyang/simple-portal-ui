import type { HTMLAttributes } from 'react';
import type { AvatarSize, AvatarTone } from '../types';
export interface SpAvatarProps extends HTMLAttributes<HTMLSpanElement> {
    name?: string;
    tone?: AvatarTone;
    size?: AvatarSize;
    icon?: string;
}
export declare function SpAvatar({ name, tone, size, icon, className, style, ...rest }: SpAvatarProps): import("react").JSX.Element;

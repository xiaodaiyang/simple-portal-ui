import type { AvatarTone, SelectOption, SelectOptionInput } from './types';
export declare function cx(...values: Array<string | false | null | undefined>): string;
export declare function clamp(value: number, min: number, max: number): number;
export declare const AVATAR_TONES: Record<AvatarTone, readonly [string, string]>;
/** Derives up to two uppercase initials from the first letters of each word. */
export declare function initials(name?: string): string;
export declare function normalizeOptions(options: SelectOptionInput[]): SelectOption[];

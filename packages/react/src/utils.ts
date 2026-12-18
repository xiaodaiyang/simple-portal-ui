import type { AvatarTone, SelectOption, SelectOptionInput } from './types';

export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export const AVATAR_TONES: Record<AvatarTone, readonly [string, string]> = {
  blue: ['#ecf2ff', '#1e5eff'],
  grey: ['#e6e9f4', '#5a607f'],
  green: ['#daf9ec', '#06a561'],
  red: ['#fde7ea', '#f0142f'],
  yellow: ['#fff9e1', '#f99600'],
  purple: ['#f0e9ff', '#7b4dff'],
  cyan: ['#e0f8ff', '#0aa5d8']
};

/** Derives up to two uppercase initials from the first letters of each word. */
export function initials(name?: string): string {
  if (!name) return '';
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

export function normalizeOptions(options: SelectOptionInput[]): SelectOption[] {
  return options.map((option) =>
    typeof option === 'string' ? { label: option, value: option } : option
  );
}

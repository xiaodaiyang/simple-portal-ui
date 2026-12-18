import type { CSSProperties } from 'react';
import { icons } from '@simple-portal-ui/core/icons';
import { cx } from '../utils';

const SOLID_ICONS: ReadonlySet<string> = new Set([
  'google',
  'facebook',
  'apple',
  'paypal',
  'github',
  'twitter',
  'linkedin',
  'instagram',
  'youtube'
]);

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
export function SpIcon({ name, size = 24, className, style }: SpIconProps) {
  const body = icons[name] ?? icons.dot ?? '';
  const solid = SOLID_ICONS.has(name);

  return (
    <svg
      className={cx('spui-icon', solid && 'spui-icon--solid', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={style}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

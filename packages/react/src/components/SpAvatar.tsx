import type { CSSProperties, HTMLAttributes } from 'react';
import type { AvatarSize, AvatarTone } from '../types';
import { AVATAR_TONES, cx, initials } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpAvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
  tone?: AvatarTone;
  size?: AvatarSize;
  icon?: string;
}

export function SpAvatar({
  name,
  tone = 'blue',
  size = 48,
  icon,
  className,
  style,
  ...rest
}: SpAvatarProps) {
  const [bg, fg] = AVATAR_TONES[tone] ?? AVATAR_TONES.blue;
  const styleWithVars = {
    '--spui-avatar-size': `${size}px`,
    '--spui-avatar-bg': bg,
    '--spui-avatar-fg': fg,
    ...style
  } as CSSProperties;

  return (
    <span
      {...rest}
      className={cx('spui-avatar', `spui-avatar--${size}`, `spui-avatar--${tone}`, className)}
      style={styleWithVars}
      aria-hidden="true"
    >
      {icon ? <SpIcon name={icon} size={Math.round(size * 0.52)} /> : initials(name)}
    </span>
  );
}

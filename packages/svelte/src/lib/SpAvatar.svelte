<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpAvatarProps, AvatarTone } from '../types';

  const TONES: Record<AvatarTone, [string, string]> = {
    blue: ['#ecf2ff', '#1e5eff'],
    grey: ['#e6e9f4', '#5a607f'],
    green: ['#daf9ec', '#06a561'],
    red: ['#fde7ea', '#f0142f'],
    yellow: ['#fff9e1', '#f99600'],
    purple: ['#f0e9ff', '#7b4dff'],
    cyan: ['#e0f8ff', '#0aa5d8']
  };

  let {
    name = '',
    tone = 'blue',
    size = 48,
    icon,
    class: className = '',
    style
  }: SpAvatarProps = $props();

  const initials = $derived.by(() => {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (!words.length) return '';
    return words
      .slice(0, 2)
      .map((word) => Array.from(word)[0] ?? '')
      .join('')
      .toUpperCase();
  });

  const palette = $derived(TONES[tone] ?? TONES.blue);
  const iconName = $derived(icon ?? (initials ? undefined : 'user'));
  const avatarStyle = $derived(
    `--spui-avatar-size:${size}px;--spui-avatar-bg:${palette[0]};--spui-avatar-fg:${palette[1]};${style ?? ''}`
  );
</script>

<span
  class="spui-avatar spui-avatar--{size} spui-avatar--{tone}{className ? ` ${className}` : ''}"
  style={avatarStyle}
  aria-hidden="true"
>
  {#if iconName}
    <SpIcon name={iconName} size={Math.round(size * 0.52)} />
  {:else}
    {initials}
  {/if}
</span>

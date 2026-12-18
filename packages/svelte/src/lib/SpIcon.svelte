<script lang="ts">
  import { icons } from '@simple-portal-ui/core/icons';
  import type { SpIconProps } from '../types';

  const SOLID_ICONS = new Set([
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
  const iconMap = icons as Record<string, string>;

  let { name, size = 24, class: className = '' }: SpIconProps = $props();

  const body = $derived(iconMap[name] ?? iconMap.dot);
  const solid = $derived(SOLID_ICONS.has(name) ? ' spui-icon--solid' : '');
</script>

<svg
  class="spui-icon{solid}{className ? ` ${className}` : ''}"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  aria-hidden="true"
  focusable="false">{@html body}</svg>

<script lang="ts">
  import type { SpBadgeProps } from '../types';

  let {
    tone = 'primary',
    solid = false,
    dot = false,
    size = 'sm',
    class: className = '',
    style,
    children
  }: SpBadgeProps = $props();

  const classes = $derived(
    [
      'spui-badge',
      `spui-badge--${tone}`,
      solid ? 'spui-badge--solid' : '',
      dot ? 'spui-badge--dot' : '',
      size === 'md' ? 'spui-badge--md' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );
</script>

<span class={classes} {style}>{@render children?.()}</span>

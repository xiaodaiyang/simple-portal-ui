<script lang="ts">
  import type { SpRingProps } from '../types';

  let {
    value = 0,
    size = 112,
    tone = 'primary',
    label,
    class: className = '',
    style
  }: SpRingProps = $props();

  const clamped = $derived(Math.min(100, Math.max(0, Number(value) || 0)));
  const display = $derived(label ?? `${Math.round(clamped)}%`);

  const classes = $derived(
    ['spui-ring', tone !== 'primary' ? `spui-ring--${tone}` : '', className].filter(Boolean).join(' ')
  );
  const ringStyle = $derived(`--spui-ring-value:${clamped};--spui-ring-size:${size}px;${style ?? ''}`);
</script>

<div
  class={classes}
  style={ringStyle}
  data-spui-ring-label={display}
  role="img"
  aria-label={`${display} progress`}
></div>

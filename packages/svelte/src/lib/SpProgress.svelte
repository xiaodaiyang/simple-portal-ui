<script lang="ts">
  import type { SpProgressProps } from '../types';

  let {
    value = 0,
    tone = 'primary',
    size = 'md',
    class: className = '',
    style
  }: SpProgressProps = $props();

  const clamped = $derived(Math.min(100, Math.max(0, Number(value) || 0)));

  const classes = $derived(
    [
      'spui-progress',
      tone !== 'primary' ? `spui-progress--${tone}` : '',
      size === 'sm' ? 'spui-progress--sm' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );
</script>

<div
  class={classes}
  {style}
  role="progressbar"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow={Math.round(clamped)}
>
  <div class="spui-progress__bar" style={`--spui-value: ${clamped}%`}></div>
</div>

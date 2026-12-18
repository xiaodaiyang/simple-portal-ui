<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpAlertProps, AlertTone } from '../types';

  const ICONS: Record<AlertTone, string> = {
    primary: 'info',
    success: 'check-circle',
    warning: 'alert-triangle',
    danger: 'alert-circle',
    neutral: 'info'
  };

  let {
    tone = 'primary',
    light = false,
    dismissible = false,
    class: className = '',
    style,
    ondismiss,
    children
  }: SpAlertProps = $props();

  let visible = $state(true);

  const iconName = $derived(ICONS[tone] ?? 'info');
  const classes = $derived(
    [
      'spui-alert',
      `spui-alert--${tone}`,
      light ? 'spui-alert--light' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );

  function dismiss() {
    visible = false;
    ondismiss?.();
  }
</script>

{#if visible}
  <div
    class={classes}
    {style}
    role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
  >
    <SpIcon name={iconName} size={20} />
    <div class="spui-alert__text">{@render children?.()}</div>
    {#if dismissible}
      <button type="button" class="spui-alert__close" aria-label="Dismiss" onclick={dismiss}>
        <SpIcon name="close" size={18} />
      </button>
    {/if}
  </div>
{/if}

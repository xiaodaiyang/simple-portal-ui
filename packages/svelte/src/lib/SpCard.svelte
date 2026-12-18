<script lang="ts">
  import type { SpCardProps } from '../types';

  let {
    title,
    subtitle,
    flat = false,
    bordered = false,
    borderedShadow = false,
    pad = 'md',
    id,
    class: className = '',
    style,
    children,
    header,
    actions
  }: SpCardProps = $props();

  const hasHeader = $derived(Boolean(title || subtitle || header || actions));

  const classes = $derived(
    [
      'spui-card',
      flat ? 'spui-card--flat' : '',
      bordered ? 'spui-card--bordered' : '',
      borderedShadow ? 'spui-card--bordered-shadow' : '',
      pad === 'sm' ? 'spui-card--pad-sm' : pad === 'lg' ? 'spui-card--pad-lg' : '',
      className
    ]
      .filter(Boolean)
      .join(' ')
  );
</script>

<section class={classes} {id} {style}>
  {#if hasHeader}
    <div class="spui-card__header">
      <div>
        {#if title}
          <h2 class="spui-card__title">{title}</h2>
        {/if}
        {#if subtitle}
          <p class="spui-card__subtitle">{subtitle}</p>
        {/if}
        {@render header?.()}
      </div>
      {#if actions}
        <div>{@render actions()}</div>
      {/if}
    </div>
    <div class="spui-card__body">
      {@render children?.()}
    </div>
  {:else}
    {@render children?.()}
  {/if}
</section>

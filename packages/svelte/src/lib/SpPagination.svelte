<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpPaginationProps } from '../types';

  type PageToken = number | 'ellipsis';

  let {
    page = $bindable(1),
    pageCount = 1,
    'aria-label': ariaLabel = 'Pagination',
    class: className = '',
    style,
    onchange
  }: SpPaginationProps = $props();

  const total = $derived(Math.max(1, Math.floor(pageCount) || 1));
  const current = $derived(Math.min(Math.max(1, Math.floor(page) || 1), total));

  function buildPages(active: number, count: number): PageToken[] {
    if (count <= 7) {
      return Array.from({ length: count }, (_, index) => index + 1);
    }
    const tokens: PageToken[] = [1];
    const start = Math.max(2, Math.min(active - 1, count - 4));
    const end = Math.min(count - 1, Math.max(active + 1, 5));
    if (start > 2) tokens.push('ellipsis');
    for (let index = start; index <= end; index += 1) tokens.push(index);
    if (end < count - 1) tokens.push('ellipsis');
    tokens.push(count);
    return tokens;
  }

  const pages: PageToken[] = $derived(buildPages(current, total));

  function go(next: number) {
    const target = Math.min(Math.max(1, next), total);
    if (target === current) return;
    page = target;
    onchange?.(target);
  }
</script>

<nav
  class="spui-pagination{className ? ` ${className}` : ''}"
  {style}
  aria-label={ariaLabel}
>
  <button
    type="button"
    class="spui-page-btn"
    aria-label="Previous page"
    disabled={current <= 1}
    onclick={() => go(current - 1)}
  >
    <SpIcon name="chevron-left" size={18} />
  </button>

  {#each pages as token, index (index)}
    {#if token === 'ellipsis'}
      <span class="spui-page-btn spui-page-btn--ellipsis" aria-hidden="true">&hellip;</span>
    {:else}
      <button
        type="button"
        class="spui-page-btn{token === current ? ' is-active' : ''}"
        aria-current={token === current ? 'page' : undefined}
        aria-label={`Page ${token}`}
        onclick={() => go(token)}
      >
        {token}
      </button>
    {/if}
  {/each}

  <button
    type="button"
    class="spui-page-btn"
    aria-label="Next page"
    disabled={current >= total}
    onclick={() => go(current + 1)}
  >
    <SpIcon name="chevron-right" size={18} />
  </button>
</nav>

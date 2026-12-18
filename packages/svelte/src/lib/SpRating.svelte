<script lang="ts">
  import SpIcon from './SpIcon.svelte';
  import type { SpRatingProps } from '../types';

  let {
    value = $bindable(0),
    max = 5,
    readonly = false,
    size = 'md',
    label = 'Rating',
    class: className = '',
    style,
    onchange
  }: SpRatingProps = $props();

  const starCount = $derived(Math.max(1, Math.floor(max)));
  const stars = $derived(Array.from({ length: starCount }, (_, index) => index + 1));
  const current = $derived(Math.min(Math.max(0, Number(value) || 0), starCount));

  function starClass(position: number): string {
    const floor = Math.floor(current);
    const hasHalf = current % 1 >= 0.5;
    if (position <= floor) return 'is-full';
    if (hasHalf && position === Math.ceil(current)) return 'is-half';
    return '';
  }

  function select(next: number) {
    if (readonly) return;
    value = next;
    onchange?.(next);
  }
</script>

<span
  class="spui-rating{size === 'sm' ? ' spui-rating--sm' : ''}{className ? ` ${className}` : ''}"
  {style}
  role={readonly ? 'img' : 'group'}
  aria-label={`${label}: ${current} out of ${starCount}`}
>
  {#each stars as star (star)}
    {#if readonly}
      <span class="spui-rating__star {starClass(star)}" aria-hidden="true">
        <SpIcon name="star" size={size === 'sm' ? 16 : 20} />
      </span>
    {:else}
      <button
        type="button"
        class="spui-rating__star {starClass(star)}"
        aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
        aria-pressed={star <= current}
        onclick={() => select(star)}
      >
        <SpIcon name="star" size={size === 'sm' ? 16 : 20} />
      </button>
    {/if}
  {/each}
</span>

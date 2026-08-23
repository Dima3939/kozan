<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase transition-colors"
    :class="variantClasses"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'clay' | 'outline' | 'stone' | 'danger';
    size?: 'sm' | 'md';
  }>(),
  {
    variant: 'clay',
    size: 'sm'
  }
);

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian';
    case 'clay':
      return 'bg-kozan-clay/10 text-kozan-clay-dark dark:bg-kozan-clay/20 dark:text-kozan-clay-light border border-kozan-clay/20';
    case 'stone':
      return 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 border border-stone-200 dark:border-stone-700';
    case 'danger':
      return 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border border-red-200 dark:border-red-800';
    case 'outline':
    default:
      return 'border border-kozan-border dark:border-kozan-border-dark text-kozan-stone dark:text-kozan-stone-light';
  }
});
</script>

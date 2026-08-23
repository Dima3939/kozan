<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none group"
    :class="[sizeClasses, variantClasses, block ? 'w-full' : '', roundedClass]"
    @click="$emit('click', $event)"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'outline' | 'clay' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
    disabled?: boolean;
    loading?: boolean;
    pill?: boolean;
  }>(),
  {
    type: 'button',
    variant: 'primary',
    size: 'md',
    block: false,
    disabled: false,
    loading: false,
    pill: false
  }
);

defineEmits<{
  (e: 'click', event: MouseEvent): void;
}>();

const roundedClass = computed(() => (props.pill ? 'rounded-full' : 'rounded-lg'));

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3.5 py-1.5 text-xs tracking-wide';
    case 'lg':
      return 'px-7 py-3.5 text-base tracking-wide';
    case 'md':
    default:
      return 'px-5 py-2.5 text-sm tracking-wide';
  }
});

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'bg-stone-100 hover:bg-stone-200 text-kozan-obsidian dark:bg-stone-800 dark:hover:bg-stone-700 dark:text-stone-100 focus:ring-stone-400';
    case 'outline':
      return 'border border-kozan-border hover:border-kozan-obsidian text-kozan-obsidian dark:border-kozan-border-dark dark:hover:border-white dark:text-stone-200 bg-transparent focus:ring-stone-400';
    case 'clay':
      return 'bg-kozan-clay hover:bg-kozan-clay-dark text-white focus:ring-kozan-clay shadow-sm';
    case 'ghost':
      return 'bg-transparent hover:bg-black/5 dark:hover:bg-white/5 text-kozan-obsidian dark:text-stone-200 focus:ring-stone-400';
    case 'primary':
    default:
      return 'bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 focus:ring-stone-900 dark:focus:ring-white shadow-soft';
  }
});
</script>

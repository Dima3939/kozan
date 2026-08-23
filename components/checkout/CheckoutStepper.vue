<template>
  <div class="py-6 border-b border-kozan-border dark:border-kozan-border-dark mb-8">
    <div class="flex items-center justify-between max-w-xl mx-auto">
      
      <!-- Step 1 -->
      <button
        @click="canNavigate(1) ? checkoutStore.setStep(1) : null"
        class="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase transition-colors"
        :class="checkoutStore.step >= 1 ? 'text-kozan-obsidian dark:text-white' : 'text-stone-400'"
      >
        <span
          class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
          :class="checkoutStore.step > 1 ? 'bg-emerald-600 text-white' : checkoutStore.step === 1 ? 'bg-kozan-clay text-white ring-4 ring-kozan-clay/20' : 'bg-stone-200 dark:bg-stone-800 text-stone-500'"
        >
          <Check v-if="checkoutStore.step > 1" class="w-4 h-4" />
          <span v-else>1</span>
        </span>
        <span class="hidden sm:inline">Shipping</span>
      </button>

      <!-- Divider -->
      <div class="flex-1 h-0.5 mx-3 bg-stone-200 dark:bg-stone-800 transition-colors" :class="{ 'bg-emerald-600 dark:bg-emerald-600': checkoutStore.step > 1 }"></div>

      <!-- Step 2 -->
      <button
        @click="canNavigate(2) ? checkoutStore.setStep(2) : null"
        class="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase transition-colors"
        :class="checkoutStore.step >= 2 ? 'text-kozan-obsidian dark:text-white' : 'text-stone-400'"
      >
        <span
          class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
          :class="checkoutStore.step > 2 ? 'bg-emerald-600 text-white' : checkoutStore.step === 2 ? 'bg-kozan-clay text-white ring-4 ring-kozan-clay/20' : 'bg-stone-200 dark:bg-stone-800 text-stone-500'"
        >
          <Check v-if="checkoutStore.step > 2" class="w-4 h-4" />
          <span v-else>2</span>
        </span>
        <span class="hidden sm:inline">Delivery</span>
      </button>

      <!-- Divider -->
      <div class="flex-1 h-0.5 mx-3 bg-stone-200 dark:bg-stone-800 transition-colors" :class="{ 'bg-emerald-600 dark:bg-emerald-600': checkoutStore.step > 2 }"></div>

      <!-- Step 3 -->
      <button
        @click="canNavigate(3) ? checkoutStore.setStep(3) : null"
        class="flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase transition-colors"
        :class="checkoutStore.step >= 3 ? 'text-kozan-obsidian dark:text-white' : 'text-stone-400'"
      >
        <span
          class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
          :class="checkoutStore.step === 3 ? 'bg-kozan-clay text-white ring-4 ring-kozan-clay/20' : 'bg-stone-200 dark:bg-stone-800 text-stone-500'"
        >
          <span>3</span>
        </span>
        <span class="hidden sm:inline">Payment</span>
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next';
import { useCheckoutStore } from '~/stores/checkoutStore';

const checkoutStore = useCheckoutStore();

const canNavigate = (targetStep: number) => {
  return targetStep < checkoutStore.step;
};
</script>

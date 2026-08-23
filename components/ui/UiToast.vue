<template>
  <div class="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 pointer-events-none max-w-sm w-full px-4">
    <TransitionGroup
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-4 opacity-0 scale-95"
      enter-to-class="translate-y-0 opacity-100 scale-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto p-4 rounded-xl shadow-card border backdrop-blur-md flex items-start gap-3 transition-all"
        :class="{
          'bg-white/95 dark:bg-kozan-dark-surface/95 border-kozan-border dark:border-kozan-border-dark text-kozan-obsidian dark:text-kozan-alabaster': toast.type === 'success' || toast.type === 'info',
          'bg-red-50/95 dark:bg-red-950/90 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200': toast.type === 'error'
        }"
      >
        <div class="mt-0.5 shrink-0">
          <CheckCircle2 v-if="toast.type === 'success'" class="w-5 h-5 text-kozan-clay dark:text-kozan-clay-light" />
          <AlertCircle v-else-if="toast.type === 'error'" class="w-5 h-5 text-red-500" />
          <Info v-else class="w-5 h-5 text-kozan-stone" />
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium leading-5">{{ toast.title }}</p>
          <p v-if="toast.message" class="text-xs text-kozan-stone dark:text-kozan-stone-light mt-0.5 leading-relaxed">{{ toast.message }}</p>
        </div>
        <button
          @click="removeToast(toast.id)"
          class="shrink-0 text-kozan-stone hover:text-kozan-obsidian dark:hover:text-white transition-colors p-1"
          aria-label="Close notification"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-vue-next';
import { useToast } from '~/composables/useToast';

const { toasts, removeToast } = useToast();
</script>

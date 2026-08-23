<template>
  <div class="my-16 p-8 sm:p-12 rounded-3xl bg-stone-100 dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
      
      <!-- Artisan Portrait & Bio -->
      <div class="md:col-span-4 flex flex-col items-center text-center sm:items-start sm:text-left">
        <div class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-kozan-clay shadow-card mb-4">
          <img
            :src="artisan.avatarUrl"
            :alt="artisan.name"
            class="w-full h-full object-cover object-center"
          />
        </div>
        <div class="flex items-center gap-2">
          <h3 class="font-serif text-xl font-medium text-kozan-obsidian dark:text-white">
            {{ artisan.name }}
          </h3>
          <span class="text-xs text-stone-400 font-serif">({{ artisan.kanji }})</span>
        </div>
        <p class="text-xs text-kozan-clay dark:text-kozan-clay-light font-semibold uppercase tracking-wider mt-1">
          Master Potter • {{ artisan.experienceYears }} Years Kiln Mastery
        </p>
        <p class="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
          {{ artisan.region }}, {{ artisan.prefecture }}
        </p>
      </div>

      <!-- Story & Philosophy Quote -->
      <div class="md:col-span-8 space-y-4 border-t md:border-t-0 md:border-l border-kozan-border dark:border-kozan-border-dark pt-6 md:pt-0 md:pl-8">
        <div class="inline-flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-stone-400">
          <span>Potter's Backstory & Technique</span>
          <span>•</span>
          <span>陶工の物語</span>
        </div>

        <p class="text-sm sm:text-base text-kozan-obsidian dark:text-stone-200 leading-relaxed font-light">
          {{ story }}
        </p>

        <blockquote class="p-4 rounded-xl bg-white dark:bg-kozan-dark-elevated border-l-4 border-kozan-clay text-xs sm:text-sm italic text-stone-600 dark:text-stone-300 font-serif">
          "{{ artisan.philosophy }}"
        </blockquote>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { ArtisanInfo } from '~/types';

defineProps<{
  artisan: ArtisanInfo;
  story: string;
}>();
</script>

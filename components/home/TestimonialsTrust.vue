<template>
  <section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Press Logos / Recognition Bar -->
    <div class="text-center mb-16">
      <p class="text-[11px] font-bold uppercase tracking-[0.25em] text-stone-400 mb-6">
        Featured In Architectural & Culinary Publications
      </p>
      <div class="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-60 dark:opacity-40 grayscale hover:grayscale-0 transition-all">
        <span class="font-cinzel text-lg sm:text-xl font-bold tracking-widest text-kozan-obsidian dark:text-white">ARCHITECTURAL DIGEST</span>
        <span class="font-serif text-xl sm:text-2xl italic text-kozan-obsidian dark:text-white">Vogue Living</span>
        <span class="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-kozan-obsidian dark:text-white">MONOCLE</span>
        <span class="font-serif text-xl sm:text-2xl font-bold text-kozan-obsidian dark:text-white">ELLE DÉCOR</span>
        <span class="font-cinzel text-lg sm:text-xl font-bold tracking-widest text-kozan-obsidian dark:text-white">KINFOLK</span>
      </div>
    </div>

    <!-- Section Title -->
    <div class="text-center max-w-2xl mx-auto mb-12">
      <div class="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light mb-2">
        <span>Collector Testimonials</span>
      </div>
      <h2 class="font-serif-heading text-3xl sm:text-4xl font-light text-kozan-obsidian dark:text-white">
        Voices from Tea Rooms & Private Collections
      </h2>
    </div>

    <!-- Testimonials Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      
      <div class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft flex flex-col justify-between">
        <div>
          <!-- Stars -->
          <div class="flex items-center gap-1 text-amber-400 mb-4">
            <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-current" />
          </div>
          <p class="text-sm text-kozan-stone dark:text-stone-300 italic leading-relaxed mb-6 font-light">
            "The Kuro-Raku tea bowl has completely altered our morning matcha practice. The thermal retention is sublime, and the hand feel has a grounded gravity you cannot find in industrial ceramic ware."
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div class="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center font-cinzel font-bold text-xs text-kozan-clay">
            JT
          </div>
          <div>
            <h4 class="text-xs font-bold text-kozan-obsidian dark:text-white">Julian Tanaka</h4>
            <p class="text-[10px] text-stone-400 uppercase tracking-wider">Urasenke Tea Practitioner, London</p>
          </div>
        </div>
      </div>

      <div class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-1 text-amber-400 mb-4">
            <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-current" />
          </div>
          <p class="text-sm text-kozan-stone dark:text-stone-300 italic leading-relaxed mb-6 font-light">
            "We commissioned a set of Bizen flagon sets for our Kyoto-inspired omakase counter. Guests immediately remark on the flame marks and texture. Unmatched craftsmanship."
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div class="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center font-cinzel font-bold text-xs text-kozan-clay">
            MR
          </div>
          <div>
            <h4 class="text-xs font-bold text-kozan-obsidian dark:text-white">Chef Marcus Reynolds</h4>
            <p class="text-[10px] text-stone-400 uppercase tracking-wider">Michelin-starred Restaurateur, NYC</p>
          </div>
        </div>
      </div>

      <div class="p-6 sm:p-8 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-1 text-amber-400 mb-4">
            <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-current" />
          </div>
          <p class="text-sm text-kozan-stone dark:text-stone-300 italic leading-relaxed mb-6 font-light">
            "Arrived in San Francisco in under four days via express courier. The signed Kiribako wooden box, certificates, and shock-proof packaging reflect the highest standard of luxury e-commerce."
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div class="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center font-cinzel font-bold text-xs text-kozan-clay">
            CL
          </div>
          <div>
            <h4 class="text-xs font-bold text-kozan-obsidian dark:text-white">Claire Laurent</h4>
            <p class="text-[10px] text-stone-400 uppercase tracking-wider">Interior Architect, Paris</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Star } from 'lucide-vue-next';
</script>

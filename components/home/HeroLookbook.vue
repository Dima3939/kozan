<template>
  <section class="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden py-8 sm:py-16 lg:py-20">
    <!-- Ambient Japanese Kanji Watermark in Background (Constrained) -->
    <div class="absolute -top-6 -right-6 select-none pointer-events-none opacity-[0.03] dark:opacity-[0.05] font-serif text-[24vw] leading-none text-kozan-obsidian dark:text-white z-0 max-w-full overflow-hidden">
      光山
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        
        <!-- Left: Editorial Typography & Value -->
        <div class="lg:col-span-5 space-y-5 sm:space-y-8 text-center lg:text-left">
          
          <div class="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-kozan-clay/10 dark:bg-kozan-clay/20 border border-kozan-clay/20 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-kozan-clay-dark dark:text-kozan-clay-light">
            <span class="w-1.5 h-1.5 rounded-full bg-kozan-clay animate-pulse"></span>
            Spring 2026 Anagama Firing
          </div>

          <h1 class="font-serif-heading text-3xl sm:text-5xl lg:text-6xl font-light text-kozan-obsidian dark:text-white leading-[1.12] sm:leading-[1.08] tracking-tight">
            Vessels Formed by <span class="italic font-normal text-kozan-clay dark:text-kozan-clay-light">Earth & Flame.</span>
          </h1>

          <p class="text-xs sm:text-base text-kozan-stone dark:text-stone-300 max-w-md mx-auto lg:mx-0 leading-relaxed font-light px-2 sm:px-0">
            Rare hand-thrown Japanese pottery, tea ceremony vessels, and functional art. Sculpted by master artisans using centuries-old wood-fired kiln traditions.
          </p>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
            <NuxtLink
              to="/catalog"
              class="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 font-medium text-xs sm:text-sm tracking-wider uppercase transition-all shadow-card group"
            >
              <span>Explore Collection</span>
              <ArrowUpRight class="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </NuxtLink>

            <NuxtLink
              to="/catalog/chawan-kuro-raku-tea-bowl"
              class="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:py-4 rounded-full border border-kozan-border dark:border-kozan-border-dark hover:border-kozan-obsidian dark:hover:border-white text-kozan-obsidian dark:text-stone-200 text-xs sm:text-sm font-medium tracking-wider uppercase transition-colors"
            >
              Featured Masterpiece
            </NuxtLink>
          </div>

          <!-- Quick Metrics (Perfect Mobile Grid) -->
          <div class="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-kozan-border dark:border-kozan-border-dark w-full max-w-md mx-auto lg:mx-0 text-center">
            <div class="px-1">
              <p class="font-cinzel text-lg sm:text-2xl font-bold text-kozan-obsidian dark:text-white">1,350°C</p>
              <p class="text-[9px] sm:text-[10px] text-kozan-stone dark:text-stone-400 uppercase tracking-wider mt-0.5">Wood-Fired</p>
            </div>
            <div class="px-1 border-x border-stone-200 dark:border-stone-800">
              <p class="font-cinzel text-lg sm:text-2xl font-bold text-kozan-obsidian dark:text-white">168 Hrs</p>
              <p class="text-[9px] sm:text-[10px] text-kozan-stone dark:text-stone-400 uppercase tracking-wider mt-0.5">Reduction</p>
            </div>
            <div class="px-1">
              <p class="font-cinzel text-lg sm:text-2xl font-bold text-kozan-obsidian dark:text-white">100%</p>
              <p class="text-[9px] sm:text-[10px] text-kozan-stone dark:text-stone-400 uppercase tracking-wider mt-0.5">Unique Glaze</p>
            </div>
          </div>

        </div>

        <!-- Right: Interactive Featured Showcase Card -->
        <div class="lg:col-span-7 relative w-full">
          <div class="relative mx-auto max-w-xl lg:max-w-none">
            
            <!-- Main Hero Image Container -->
            <div class="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-kozan-border/70 dark:border-kozan-border-dark bg-stone-100 dark:bg-stone-900 group">
              <img
                src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1400&auto=format&fit=crop&q=90"
                alt="Kuro-Raku Black Tea Bowl on timber altar"
                class="w-full h-[320px] sm:h-[480px] lg:h-[560px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <!-- Gradient Vignette -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>

              <!-- Floating Price & Title Pill -->
              <div class="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl glass-panel-light dark:glass-panel-dark border border-white/40 dark:border-stone-700/50 shadow-card flex items-center justify-between gap-3">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 sm:gap-2">
                    <span class="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light truncate">
                      Ceremonial Tea Ware
                    </span>
                    <span class="text-xs text-stone-400 hidden sm:inline">•</span>
                    <span class="text-[11px] sm:text-xs text-stone-500 dark:text-stone-400 truncate hidden sm:inline">Kenzo Ogata, Kyoto</span>
                  </div>
                  <h3 class="font-serif-heading text-base sm:text-xl font-medium text-kozan-obsidian dark:text-white truncate mt-0.5">
                    Kuro-Raku Black Tea Bowl (黒楽)
                  </h3>
                </div>

                <div class="text-right shrink-0">
                  <p class="text-sm sm:text-lg font-bold font-cinzel text-kozan-obsidian dark:text-white">
                    {{ currencyStore.formatPrice(260) }}
                  </p>
                  <button
                    @click="handleQuickAddHero"
                    class="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-kozan-clay hover:text-kozan-clay-dark dark:text-kozan-clay-light underline transition-colors"
                  >
                    Quick Add +
                  </button>
                </div>
              </div>
            </div>

            <!-- Floating Stamp Badge (Hidden on very small screens, visible on sm+) -->
            <div class="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white dark:bg-kozan-dark-elevated border border-kozan-border dark:border-kozan-border-dark shadow-medium p-1.5 sm:p-2 flex flex-col items-center justify-center text-center rotate-12">
              <span class="font-cinzel text-[9px] sm:text-xs font-bold text-kozan-clay">KYOTO</span>
              <span class="text-[7px] sm:text-[9px] uppercase tracking-widest text-stone-500">MASTER</span>
              <span class="text-[9px] sm:text-xs font-bold text-kozan-obsidian dark:text-white">KILN</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useCartStore } from '~/stores/cartStore';
import { useToast } from '~/composables/useToast';
import { PRODUCTS_DATA } from '~/server/data/products';

const currencyStore = useCurrencyStore();
const cartStore = useCartStore();
const toast = useToast();

const handleQuickAddHero = () => {
  const heroProduct = PRODUCTS_DATA[0];
  if (heroProduct) {
    cartStore.addItem(heroProduct, 1);
    toast.success('Added to Bag', `${heroProduct.name} has been added to your shopping bag.`);
  }
};
</script>

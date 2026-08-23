<template>
  <section class="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Section Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 pb-6 border-b border-kozan-border dark:border-kozan-border-dark gap-4 sm:gap-6">
      <div>
        <div class="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light mb-1.5">
          <span>Curated Selection</span>
          <span>•</span>
          <span>手作り陶器</span>
        </div>
        <h2 class="font-serif-heading text-2xl sm:text-4xl font-light text-kozan-obsidian dark:text-white">
          Masterpiece Ceramics
        </h2>
      </div>

      <!-- Quick Category Tabs (Scrollable on mobile) -->
      <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          v-for="tab in filterTabs"
          :key="tab.value"
          @click="activeTab = tab.value"
          class="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-all shrink-0"
          :class="activeTab === tab.value
            ? 'bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian shadow-sm'
            : 'bg-stone-100 dark:bg-stone-800 text-kozan-stone dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Product Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
      <ProductCard
        v-for="product in displayedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Bottom Action -->
    <div class="mt-10 sm:mt-14 text-center">
      <NuxtLink
        to="/catalog"
        class="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 sm:py-4 rounded-full border border-kozan-obsidian dark:border-white text-kozan-obsidian dark:text-white hover:bg-kozan-obsidian hover:text-white dark:hover:bg-white dark:hover:text-kozan-obsidian font-medium text-xs tracking-widest uppercase transition-all shadow-soft group"
      >
        <span>View All {{ totalCount }} Works in Catalogue</span>
        <ArrowRight class="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
import ProductCard from '~/components/catalog/ProductCard.vue';
import { PRODUCTS_DATA } from '~/server/data/products';

const activeTab = ref<'all' | 'tea-ware' | 'vases-vessels' | 'sake-sets'>('all');

const filterTabs = [
  { label: 'All Curations', value: 'all' },
  { label: 'Tea Ceremony', value: 'tea-ware' },
  { label: 'Vases & Vessels', value: 'vases-vessels' },
  { label: 'Sake Sets', value: 'sake-sets' }
];

const totalCount = PRODUCTS_DATA.length;

const displayedProducts = computed(() => {
  if (activeTab.value === 'all') {
    return PRODUCTS_DATA.slice(0, 8);
  }
  return PRODUCTS_DATA.filter(p => p.category === activeTab.value).slice(0, 8);
});
</script>

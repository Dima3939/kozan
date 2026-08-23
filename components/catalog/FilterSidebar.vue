<template>
  <div class="space-y-6">
    
    <!-- Filter Header -->
    <div class="flex items-center justify-between pb-4 border-b border-kozan-border dark:border-kozan-border-dark">
      <div class="flex items-center gap-2">
        <SlidersHorizontal class="w-4 h-4 text-kozan-clay" />
        <h3 class="font-cinzel text-sm font-bold tracking-wider text-kozan-obsidian dark:text-white uppercase">
          Filters
        </h3>
      </div>
      <button
        v-if="catalogStore.hasActiveFilters"
        @click="catalogStore.resetFilters()"
        class="text-xs text-kozan-clay hover:text-kozan-clay-dark dark:text-kozan-clay-light font-semibold uppercase tracking-wider transition-colors"
      >
        Reset All
      </button>
    </div>

    <!-- Category Filter -->
    <div class="space-y-3">
      <h4 class="text-xs font-bold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200">
        Ceramic Category
      </h4>
      <div class="space-y-1.5 text-xs">
        <label
          v-for="cat in categories"
          :key="cat.value"
          class="flex items-center justify-between py-1.5 px-2 rounded-lg cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          :class="{ 'bg-stone-100 dark:bg-stone-800 font-semibold text-kozan-clay dark:text-kozan-clay-light': catalogStore.activeCategory === cat.value }"
        >
          <div class="flex items-center gap-2">
            <input
              type="radio"
              name="category"
              :value="cat.value"
              :checked="catalogStore.activeCategory === cat.value"
              @change="catalogStore.setCategory(cat.value as any)"
              class="text-kozan-clay focus:ring-kozan-clay"
            />
            <span>{{ cat.label }}</span>
          </div>
          <span class="text-[10px] text-stone-400 font-mono">({{ cat.count }})</span>
        </label>
      </div>
    </div>

    <!-- Clay & Glaze Technique -->
    <div class="space-y-3 pt-4 border-t border-kozan-border dark:border-kozan-border-dark">
      <h4 class="text-xs font-bold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200">
        Clay & Region
      </h4>
      <select
        v-model="catalogStore.selectedClay"
        class="w-full text-xs py-2 px-3 rounded-lg bg-stone-50 dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark text-kozan-obsidian dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-kozan-clay"
      >
        <option value="all">All Regional Clays</option>
        <option value="Kyoto">Kyoto Sandstone Clay</option>
        <option value="Shigaraki">Shigaraki Granular Clay</option>
        <option value="Bizen">Bizen Iron-Rich Rice Field Clay</option>
        <option value="Amakusa">Amakusa Porcelain Stone</option>
        <option value="Tanba">Tanba Iron Silt</option>
        <option value="Hagi">Hagi White Feldspar Clay</option>
      </select>
    </div>

    <!-- Price Range Filter -->
    <div class="space-y-3 pt-4 border-t border-kozan-border dark:border-kozan-border-dark">
      <div class="flex items-center justify-between">
        <h4 class="text-xs font-bold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200">
          Max Price
        </h4>
        <span class="text-xs font-cinzel font-bold text-kozan-clay">
          {{ currencyStore.formatPrice(catalogStore.priceRange[1]) }}
        </span>
      </div>
      <input
        type="range"
        min="80"
        max="400"
        step="10"
        :value="catalogStore.priceRange[1]"
        @input="handlePriceInput"
        class="w-full accent-kozan-clay cursor-pointer"
      />
      <div class="flex justify-between text-[10px] text-stone-400 font-mono">
        <span>{{ currencyStore.formatPrice(80) }}</span>
        <span>{{ currencyStore.formatPrice(400) }}</span>
      </div>
    </div>

    <!-- In Stock Only Switch -->
    <div class="pt-4 border-t border-kozan-border dark:border-kozan-border-dark">
      <label class="flex items-center justify-between cursor-pointer py-1">
        <span class="text-xs font-medium text-kozan-obsidian dark:text-stone-200">In Stock Pieces Only</span>
        <input
          type="checkbox"
          :checked="catalogStore.inStockOnly"
          @change="catalogStore.toggleStockOnly()"
          class="rounded text-kozan-clay focus:ring-kozan-clay"
        />
      </label>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { SlidersHorizontal } from 'lucide-vue-next';
import { useCatalogStore } from '~/stores/catalogStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { PRODUCTS_DATA } from '~/server/data/products';

const catalogStore = useCatalogStore();
const currencyStore = useCurrencyStore();

const categories = computed(() => [
  { label: 'All Pieces', value: 'all', count: PRODUCTS_DATA.length },
  { label: 'Tea Ceremony (Chawan)', value: 'tea-ware', count: PRODUCTS_DATA.filter(p => p.category === 'tea-ware').length },
  { label: 'Vases & Vessels', value: 'vases-vessels', count: PRODUCTS_DATA.filter(p => p.category === 'vases-vessels').length },
  { label: 'Tableware & Platters', value: 'tableware', count: PRODUCTS_DATA.filter(p => p.category === 'tableware').length },
  { label: 'Sake Sets & Flacons', value: 'sake-sets', count: PRODUCTS_DATA.filter(p => p.category === 'sake-sets').length },
  { label: 'Sculptural & Incense', value: 'sculptural', count: PRODUCTS_DATA.filter(p => p.category === 'sculptural').length }
]);

const handlePriceInput = (e: Event) => {
  const val = Number((e.target as HTMLInputElement).value);
  catalogStore.setPriceRange([0, val]);
};
</script>

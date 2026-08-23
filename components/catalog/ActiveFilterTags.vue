<template>
  <div v-if="catalogStore.hasActiveFilters" class="flex flex-wrap items-center gap-2 py-3">
    <span class="text-[11px] font-bold uppercase tracking-wider text-stone-400 mr-1">Active:</span>

    <!-- Category Tag -->
    <span
      v-if="catalogStore.activeCategory !== 'all'"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 dark:bg-stone-800 text-xs font-medium text-kozan-obsidian dark:text-stone-200"
    >
      <span>{{ catalogStore.activeCategory.replace('-', ' ') }}</span>
      <button @click="catalogStore.setCategory('all')" class="hover:text-red-500">
        <X class="w-3.5 h-3.5" />
      </button>
    </span>

    <!-- Clay Tag -->
    <span
      v-if="catalogStore.selectedClay !== 'all'"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 dark:bg-stone-800 text-xs font-medium text-kozan-obsidian dark:text-stone-200"
    >
      <span>Clay: {{ catalogStore.selectedClay }}</span>
      <button @click="catalogStore.setClay('all')" class="hover:text-red-500">
        <X class="w-3.5 h-3.5" />
      </button>
    </span>

    <!-- Search Query Tag -->
    <span
      v-if="catalogStore.searchQuery.trim() !== ''"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 dark:bg-stone-800 text-xs font-medium text-kozan-obsidian dark:text-stone-200"
    >
      <span>"{{ catalogStore.searchQuery }}"</span>
      <button @click="catalogStore.setSearch('')" class="hover:text-red-500">
        <X class="w-3.5 h-3.5" />
      </button>
    </span>

    <!-- Max Price Tag -->
    <span
      v-if="catalogStore.priceRange[1] < 400"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 dark:bg-stone-800 text-xs font-medium text-kozan-obsidian dark:text-stone-200"
    >
      <span>≤ {{ currencyStore.formatPrice(catalogStore.priceRange[1]) }}</span>
      <button @click="catalogStore.setPriceRange([0, 400])" class="hover:text-red-500">
        <X class="w-3.5 h-3.5" />
      </button>
    </span>

    <!-- In Stock Tag -->
    <span
      v-if="catalogStore.inStockOnly"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/80 dark:bg-stone-800 text-xs font-medium text-kozan-obsidian dark:text-stone-200"
    >
      <span>In Stock Only</span>
      <button @click="catalogStore.toggleStockOnly()" class="hover:text-red-500">
        <X class="w-3.5 h-3.5" />
      </button>
    </span>

    <!-- Clear All -->
    <button
      @click="catalogStore.resetFilters()"
      class="text-xs text-kozan-clay hover:underline ml-2 font-medium"
    >
      Clear All
    </button>
  </div>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next';
import { useCatalogStore } from '~/stores/catalogStore';
import { useCurrencyStore } from '~/stores/currencyStore';

const catalogStore = useCatalogStore();
const currencyStore = useCurrencyStore();
</script>

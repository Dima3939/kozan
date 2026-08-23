<template>
  <div class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Breadcrumbs & Header -->
    <div class="mb-8 pb-6 border-b border-kozan-border dark:border-kozan-border-dark">
      <div class="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light mb-2">
        <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
        <span>/</span>
        <span>Catalogue</span>
      </div>

      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="font-serif-heading text-3xl sm:text-5xl font-light text-kozan-obsidian dark:text-white">
            The Complete Collection
          </h1>
          <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-400 mt-1 max-w-xl font-light">
            Individually thrown and kiln-fired works. Each piece is accompanied by a signed collector's box.
          </p>
        </div>

        <!-- Controls: Sort & Mobile Filter Trigger -->
        <div class="flex items-center gap-3">
          <!-- Mobile Filter Button -->
          <button
            @click="isMobileFiltersOpen = !isMobileFiltersOpen"
            class="lg:hidden px-4 py-2.5 rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
          >
            <SlidersHorizontal class="w-4 h-4 text-kozan-clay" />
            <span>Filters</span>
          </button>

          <!-- Sort Select Dropdown -->
          <div class="flex items-center gap-2 text-xs">
            <span class="text-stone-400 hidden sm:inline uppercase font-bold tracking-wider">Sort:</span>
            <select
              v-model="catalogStore.sortBy"
              class="px-3.5 py-2.5 rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-stone-200 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-kozan-clay cursor-pointer"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Collector Rating</option>
              <option value="newest">Newest Kiln Firings</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Active Filters Chips -->
      <ActiveFilterTags />
    </div>

    <!-- Main Catalog Grid Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- Desktop Sidebar Filters -->
      <aside class="hidden lg:block lg:col-span-3 sticky top-28 p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft">
        <FilterSidebar />
      </aside>

      <!-- Mobile Filter Modal / Drawer -->
      <div v-if="isMobileFiltersOpen" class="fixed inset-0 z-50 lg:hidden flex">
        <div class="fixed inset-0 bg-black/50 backdrop-blur-xs" @click="isMobileFiltersOpen = false"></div>
        <div class="relative ml-auto w-full max-w-xs bg-white dark:bg-kozan-dark-surface h-full p-6 overflow-y-auto shadow-drawer flex flex-col justify-between">
          <FilterSidebar />
          <UiButton class="mt-6" block @click="isMobileFiltersOpen = false">
            Apply Filters
          </UiButton>
        </div>
      </div>

      <!-- Products Grid -->
      <main class="lg:col-span-9">
        <!-- Results Counter -->
        <div class="flex items-center justify-between text-xs text-kozan-stone dark:text-stone-400 mb-6">
          <span>Showing <strong class="text-kozan-obsidian dark:text-white">{{ filteredProducts.length }}</strong> works</span>
          <span v-if="catalogStore.inStockOnly" class="text-emerald-700 dark:text-emerald-400 font-semibold">
            ✓ In Stock Only
          </span>
        </div>

        <!-- Empty State -->
        <div
          v-if="filteredProducts.length === 0"
          class="py-20 text-center rounded-2xl border border-dashed border-kozan-border dark:border-kozan-border-dark p-8"
        >
          <p class="font-serif text-2xl text-kozan-obsidian dark:text-white mb-2">No Matching Ceramics Found</p>
          <p class="text-xs text-kozan-stone dark:text-stone-400 max-w-md mx-auto mb-6">
            Try loosening your price filters or selecting "All Regional Clays" to view our complete kiln catalogue.
          </p>
          <UiButton @click="catalogStore.resetFilters()" variant="primary" pill>
            Reset All Filters
          </UiButton>
        </div>

        <!-- Grid of Products -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            v-for="p in filteredProducts"
            :key="p.id"
            :product="p"
          />
        </div>
      </main>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { SlidersHorizontal } from 'lucide-vue-next';
import FilterSidebar from '~/components/catalog/FilterSidebar.vue';
import ActiveFilterTags from '~/components/catalog/ActiveFilterTags.vue';
import ProductCard from '~/components/catalog/ProductCard.vue';
import { useCatalogStore } from '~/stores/catalogStore';
import { PRODUCTS_DATA } from '~/server/data/products';

const catalogStore = useCatalogStore();
const isMobileFiltersOpen = ref(false);

const filteredProducts = computed(() => {
  let list = [...PRODUCTS_DATA];

  // Category
  if (catalogStore.activeCategory !== 'all') {
    list = list.filter(p => p.category === catalogStore.activeCategory);
  }

  // Search
  if (catalogStore.searchQuery.trim() !== '') {
    const q = catalogStore.searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.kanjiName.includes(q) ||
      p.clayType.toLowerCase().includes(q) ||
      p.artisan.name.toLowerCase().includes(q)
    );
  }

  // Clay
  if (catalogStore.selectedClay !== 'all') {
    list = list.filter(p => p.clayType.toLowerCase().includes(catalogStore.selectedClay.toLowerCase()));
  }

  // Price
  list = list.filter(p => p.priceUsd <= catalogStore.priceRange[1]);

  // In Stock
  if (catalogStore.inStockOnly) {
    list = list.filter(p => p.inStock > 0);
  }

  // Sort
  switch (catalogStore.sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.priceUsd - b.priceUsd);
      break;
    case 'price-desc':
      list.sort((a, b) => b.priceUsd - a.priceUsd);
      break;
    case 'rating':
      list.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      list.sort((a, b) => (b.badge === 'New Arrival' ? 1 : 0) - (a.badge === 'New Arrival' ? 1 : 0));
      break;
    case 'featured':
    default:
      list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
      break;
  }

  return list;
});

useHead({
  title: 'Catalog — Kōzan (光山) Japanese Ceramics',
  meta: [
    {
      name: 'description',
      content: 'Browse our full catalog of tea ceremony bowls, anagama vases, and tableware.'
    }
  ]
});
</script>

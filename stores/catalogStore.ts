import { defineStore } from 'pinia';
import type { CeramicCategory } from '~/types';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    activeCategory: 'all' as CeramicCategory | 'all',
    searchQuery: '',
    selectedClay: 'all',
    priceRange: [0, 400] as [number, number],
    inStockOnly: false,
    sortBy: 'featured' as 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest',
    isSearchModalOpen: false,
    isFilterDrawerOpen: false
  }),

  getters: {
    hasActiveFilters: (state) => {
      return (
        state.activeCategory !== 'all' ||
        state.searchQuery.trim() !== '' ||
        state.selectedClay !== 'all' ||
        state.priceRange[0] > 0 ||
        state.priceRange[1] < 400 ||
        state.inStockOnly ||
        state.sortBy !== 'featured'
      );
    }
  },

  actions: {
    setCategory(category: CeramicCategory | 'all') {
      this.activeCategory = category;
    },

    setSearch(query: string) {
      this.searchQuery = query;
    },

    setClay(clay: string) {
      this.selectedClay = clay;
    },

    setPriceRange(range: [number, number]) {
      this.priceRange = range;
    },

    setSortBy(sort: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest') {
      this.sortBy = sort;
    },

    toggleStockOnly() {
      this.inStockOnly = !this.inStockOnly;
    },

    resetFilters() {
      this.activeCategory = 'all';
      this.searchQuery = '';
      this.selectedClay = 'all';
      this.priceRange = [0, 400];
      this.inStockOnly = false;
      this.sortBy = 'featured';
    },

    openSearchModal() {
      this.isSearchModalOpen = true;
    },

    closeSearchModal() {
      this.isSearchModalOpen = false;
    },

    toggleFilterDrawer() {
      this.isFilterDrawerOpen = !this.isFilterDrawerOpen;
    }
  }
});

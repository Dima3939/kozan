<template>
  <div class="relative z-50">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity ease-linear duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity ease-linear duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="catalogStore.isSearchModalOpen"
        class="fixed inset-0 bg-black/60 backdrop-blur-md"
        @click="catalogStore.closeSearchModal()"
      ></div>
    </Transition>

    <!-- Search Dialog -->
    <Transition
      enter-active-class="transition ease-out duration-250"
      enter-from-class="opacity-0 scale-95 -translate-y-4"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 -translate-y-4"
    >
      <div
        v-if="catalogStore.isSearchModalOpen"
        class="fixed inset-x-4 top-16 sm:top-24 max-w-2xl mx-auto bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark rounded-2xl shadow-card overflow-hidden z-50 flex flex-col"
      >
        <!-- Search Input Bar -->
        <div class="p-4 sm:p-5 border-b border-kozan-border dark:border-kozan-border-dark flex items-center gap-3">
          <Search class="w-5 h-5 text-kozan-stone shrink-0" />
          <input
            ref="searchInputRef"
            v-model="searchInput"
            type="text"
            placeholder="Search vessels, tea bowls, artisans, glazes, or clay types..."
            class="flex-1 bg-transparent text-sm sm:text-base font-medium text-kozan-obsidian dark:text-white placeholder:text-stone-400 focus:outline-none"
            @keyup.esc="catalogStore.closeSearchModal()"
          />
          <button
            v-if="searchInput"
            @click="searchInput = ''"
            class="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
          >
            <X class="w-4 h-4" />
          </button>
          <button
            @click="catalogStore.closeSearchModal()"
            class="text-xs font-semibold uppercase tracking-wider text-kozan-stone hover:text-kozan-obsidian dark:hover:text-white px-2 py-1"
          >
            ESC
          </button>
        </div>

        <!-- Live Search Results / Quick Suggestions -->
        <div class="max-h-96 overflow-y-auto p-4 sm:p-5">
          <!-- When user types -->
          <div v-if="filteredResults.length > 0" class="space-y-2">
            <p class="text-[11px] font-bold uppercase tracking-wider text-stone-400 px-2">
              Found {{ filteredResults.length }} Ceramic Masterpieces
            </p>
            <div
              v-for="prod in filteredResults"
              :key="prod.id"
              @click="handleSelectProduct(prod.slug)"
              class="flex items-center gap-4 p-2.5 rounded-xl hover:bg-stone-50 dark:hover:bg-kozan-dark-elevated cursor-pointer transition-colors group"
            >
              <img
                :src="prod.images.hero"
                :alt="prod.name"
                class="w-14 h-14 object-cover rounded-lg bg-stone-100 dark:bg-stone-800"
              />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <h4 class="text-sm font-medium text-kozan-obsidian dark:text-white group-hover:text-kozan-clay transition-colors truncate">
                    {{ prod.name }}
                  </h4>
                  <span class="text-xs text-stone-400">({{ prod.kanjiName }})</span>
                </div>
                <p class="text-xs text-kozan-stone dark:text-stone-400 truncate">
                  {{ prod.clayType }} • {{ prod.artisan.name }}
                </p>
              </div>
              <span class="text-sm font-bold text-kozan-obsidian dark:text-white shrink-0">
                {{ currencyStore.formatPrice(prod.priceUsd) }}
              </span>
            </div>
          </div>

          <!-- Empty search match -->
          <div v-else-if="searchInput.trim() !== ''" class="py-8 text-center text-kozan-stone dark:text-stone-400">
            <p class="text-sm">No items found matching "<span class="font-semibold text-kozan-obsidian dark:text-white">{{ searchInput }}</span>"</p>
            <p class="text-xs mt-1">Try searching for "Raku", "Matcha", "Vase", or "Shino".</p>
          </div>

          <!-- Quick Suggestion Tags -->
          <div v-else class="space-y-4">
            <p class="text-xs font-bold uppercase tracking-wider text-stone-400">Popular Searches</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="tag in ['Kuro-Raku Tea Bowl', 'Anagama Wood-Fired', 'Kyusu Teapot', 'Bizen Sake Set', 'Snow Shino Platter']"
                :key="tag"
                @click="searchInput = tag"
                class="text-xs px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-kozan-obsidian dark:text-stone-300 hover:bg-kozan-clay hover:text-white transition-colors"
              >
                {{ tag }}
              </button>
            </div>
          </div>
        </div>

      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';
import { Search, X } from 'lucide-vue-next';
import { useCatalogStore } from '~/stores/catalogStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { PRODUCTS_DATA } from '~/server/data/products';
import { useRouter } from 'vue-router';

const catalogStore = useCatalogStore();
const currencyStore = useCurrencyStore();
const router = useRouter();

const searchInput = ref('');
const searchInputRef = ref<HTMLInputElement | null>(null);

watch(
  () => catalogStore.isSearchModalOpen,
  (isOpen) => {
    if (isOpen) {
      searchInput.value = '';
      nextTick(() => {
        searchInputRef.value?.focus();
      });
    }
  }
);

const filteredResults = computed(() => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.kanjiName.includes(q) ||
      p.clayType.toLowerCase().includes(q) ||
      p.artisan.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
});

const handleSelectProduct = (slug: string) => {
  catalogStore.closeSearchModal();
  router.push(`/catalog/${slug}`);
};
</script>

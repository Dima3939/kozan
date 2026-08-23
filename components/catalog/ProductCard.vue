<template>
  <div class="group relative flex flex-col rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark overflow-hidden transition-all duration-300 hover:shadow-card">
    
    <!-- Image Gallery Container -->
    <div class="relative aspect-square w-full overflow-hidden bg-stone-100 dark:bg-stone-900">
      <!-- Main Image -->
      <img
        :src="product.images.hero"
        :alt="product.name"
        class="h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Badge (Masterpiece / Limited Edition / Rare Clay) -->
      <div v-if="product.badge" class="absolute top-3 left-3 z-10">
        <span
          class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm"
          :class="{
            'bg-kozan-clay text-white': product.badge === 'Masterpiece',
            'bg-kozan-obsidian/85 text-white dark:bg-white/90 dark:text-kozan-obsidian': product.badge === 'Limited Edition',
            'bg-emerald-800/85 text-white': product.badge === 'Rare Clay',
            'bg-stone-900/80 text-white': product.badge === 'New Arrival'
          }"
        >
          {{ product.badge }}
        </span>
      </div>

      <!-- Wishlist Heart Button -->
      <button
        @click.prevent.stop="handleToggleWishlist"
        class="absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200"
        :class="isWishlisted ? 'bg-red-50 text-red-500 dark:bg-red-950/80 dark:text-red-400 shadow-sm' : 'bg-white/80 dark:bg-black/60 text-stone-500 hover:text-red-500 opacity-80 group-hover:opacity-100'"
        :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <Heart class="w-4 h-4 transition-transform active:scale-125" :class="{ 'fill-current': isWishlisted }" />
      </button>

      <!-- Quick Add Overlay on Hover (Desktop) -->
      <div class="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 hidden sm:block">
        <button
          @click.prevent.stop="handleQuickAdd"
          class="w-full py-2.5 px-4 rounded-xl bg-white/95 dark:bg-kozan-dark-elevated/95 backdrop-blur-md text-kozan-obsidian dark:text-white hover:bg-kozan-obsidian hover:text-white dark:hover:bg-white dark:hover:text-kozan-obsidian text-xs font-semibold uppercase tracking-wider shadow-medium flex items-center justify-center gap-2 transition-all"
        >
          <ShoppingBag class="w-3.5 h-3.5" />
          <span>Quick Add</span>
        </button>
      </div>
    </div>

    <!-- Product Details -->
    <div class="flex flex-1 flex-col p-4 sm:p-5 justify-between">
      <div>
        <div class="flex items-center justify-between text-[11px] text-kozan-stone dark:text-stone-400 uppercase tracking-wider mb-1">
          <span>{{ product.category.replace('-', ' ') }}</span>
          <span>{{ product.kanjiName }}</span>
        </div>

        <NuxtLink :to="`/catalog/${product.slug}`" class="block group/link">
          <h3 class="font-serif text-lg font-medium text-kozan-obsidian dark:text-white group-hover/link:text-kozan-clay transition-colors line-clamp-1">
            {{ product.name }}
          </h3>
        </NuxtLink>

        <p class="text-xs text-kozan-stone dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
          {{ product.shortDescription }}
        </p>
      </div>

      <!-- Price & Rating Row -->
      <div class="mt-4 pt-3 border-t border-kozan-border/70 dark:border-kozan-border-dark flex items-center justify-between">
        <div>
          <div class="flex items-baseline gap-2">
            <span class="font-cinzel text-base font-bold text-kozan-obsidian dark:text-white">
              {{ currencyStore.formatPrice(product.priceUsd) }}
            </span>
            <span
              v-if="product.originalPriceUsd"
              class="text-xs text-stone-400 line-through"
            >
              {{ currencyStore.formatPrice(product.originalPriceUsd) }}
            </span>
          </div>
          <span v-if="product.inStock <= 3" class="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
            Only {{ product.inStock }} left in kiln
          </span>
        </div>

        <!-- Rating Pill -->
        <div class="flex items-center gap-1 text-xs text-kozan-stone dark:text-stone-300">
          <Star class="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span class="font-bold text-kozan-obsidian dark:text-white">{{ product.rating }}</span>
          <span class="text-stone-400 text-[10px]">({{ product.reviewsCount }})</span>
        </div>
      </div>

      <!-- Mobile Quick Add Button -->
      <button
        @click="handleQuickAdd"
        class="sm:hidden mt-3 w-full py-2 px-3 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-kozan-obsidian dark:text-white hover:bg-kozan-clay hover:text-white transition-colors flex items-center justify-center gap-1.5"
      >
        <ShoppingBag class="w-3.5 h-3.5" />
        <span>Add to Bag</span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ShoppingBag, Heart, Star } from 'lucide-vue-next';
import type { ProductItem } from '~/types';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useCartStore } from '~/stores/cartStore';
import { useToast } from '~/composables/useToast';

const props = defineProps<{
  product: ProductItem;
}>();

const currencyStore = useCurrencyStore();
const cartStore = useCartStore();
const toast = useToast();

const isWishlisted = computed(() => cartStore.isInWishlist(props.product.id));

const handleToggleWishlist = () => {
  cartStore.toggleWishlist(props.product.id);
  if (isWishlisted.value) {
    toast.success('Wishlist', `${props.product.name} saved to your favorites.`);
  } else {
    toast.info('Wishlist', `${props.product.name} removed from favorites.`);
  }
};

const handleQuickAdd = () => {
  cartStore.addItem(props.product, 1);
  toast.success('Added to Bag', `${props.product.name} added to your shopping bag.`);
};
</script>

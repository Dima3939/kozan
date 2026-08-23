<template>
  <div class="space-y-6">
    
    <!-- Category, Kanji, Breadcrumb -->
    <div class="space-y-2">
      <div class="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light">
        <NuxtLink to="/catalog" class="hover:underline">Catalog</NuxtLink>
        <span>/</span>
        <NuxtLink :to="`/collections/${product.category}`" class="hover:underline">
          {{ product.category.replace('-', ' ') }}
        </NuxtLink>
      </div>

      <div class="flex items-baseline justify-between">
        <h1 class="font-serif-heading text-3xl sm:text-4xl font-light text-kozan-obsidian dark:text-white leading-tight">
          {{ product.name }}
        </h1>
        <span class="font-serif text-xl sm:text-2xl text-stone-400 dark:text-stone-500 shrink-0 ml-4">
          {{ product.kanjiName }}
        </span>
      </div>

      <!-- Rating & Stock Badge -->
      <div class="flex items-center gap-4 pt-1">
        <div class="flex items-center gap-1.5 text-xs text-kozan-stone dark:text-stone-300">
          <div class="flex items-center text-amber-400">
            <Star v-for="i in 5" :key="i" class="w-4 h-4 fill-current" />
          </div>
          <span class="font-bold text-kozan-obsidian dark:text-white">{{ product.rating }}</span>
          <span class="text-stone-400">({{ product.reviewsCount }} verified collector reviews)</span>
        </div>

        <span class="text-stone-300 dark:text-stone-700">•</span>

        <span v-if="product.inStock > 0" class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>In Stock ({{ product.inStock }} left)</span>
        </span>
        <span v-else class="text-xs font-semibold text-red-500">
          Kiln Batch Sold Out
        </span>
      </div>
    </div>

    <!-- Pricing Row -->
    <div class="p-4 rounded-xl bg-stone-100/80 dark:bg-kozan-dark-elevated border border-kozan-border dark:border-kozan-border-dark flex items-baseline justify-between">
      <div>
        <div class="flex items-baseline gap-3">
          <span class="font-cinzel text-2xl sm:text-3xl font-bold text-kozan-obsidian dark:text-white">
            {{ currencyStore.formatPrice(product.priceUsd) }}
          </span>
          <span
            v-if="product.originalPriceUsd"
            class="text-sm sm:text-base text-stone-400 line-through"
          >
            {{ currencyStore.formatPrice(product.originalPriceUsd) }}
          </span>
        </div>
        <p class="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
          Taxes calculated at checkout • Includes authentic Paulownia wooden box
        </p>
      </div>

      <!-- Free Shipping Check -->
      <div class="hidden sm:block text-right text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
        <span>✓ Eligible for Free Global Express</span>
      </div>
    </div>

    <!-- Short Summary Description -->
    <p class="text-sm text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
      {{ product.shortDescription }}
    </p>

    <!-- Key Quick Specs Pills -->
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
      <div class="p-2.5 rounded-lg bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark">
        <span class="text-[10px] text-stone-400 uppercase font-bold block">Clay Type</span>
        <span class="font-medium text-kozan-obsidian dark:text-white truncate block">{{ product.clayType }}</span>
      </div>

      <div class="p-2.5 rounded-lg bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark">
        <span class="text-[10px] text-stone-400 uppercase font-bold block">Kiln Firing</span>
        <span class="font-medium text-kozan-obsidian dark:text-white truncate block">{{ product.kilnType }}</span>
      </div>

      <div class="p-2.5 rounded-lg bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark col-span-2 sm:col-span-1">
        <span class="text-[10px] text-stone-400 uppercase font-bold block">Temperature</span>
        <span class="font-medium text-kozan-obsidian dark:text-white truncate block">{{ product.firingTempCelsius }}°C ({{ product.firingHours }}h)</span>
      </div>
    </div>

    <!-- Purchase Quantity & CTAs -->
    <div class="space-y-3 pt-2">
      <div class="flex items-center gap-3">
        <!-- Quantity Picker -->
        <div class="flex items-center border border-kozan-border dark:border-kozan-border-dark rounded-xl bg-white dark:bg-kozan-dark-surface p-1 shadow-sm">
          <button
            @click="quantity = Math.max(1, quantity - 1)"
            class="p-2 text-stone-500 hover:text-kozan-obsidian dark:hover:text-white transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus class="w-4 h-4" />
          </button>
          <span class="px-3 font-semibold text-sm text-kozan-obsidian dark:text-white select-none">
            {{ quantity }}
          </span>
          <button
            @click="quantity = Math.min(product.inStock, quantity + 1)"
            class="p-2 text-stone-500 hover:text-kozan-obsidian dark:hover:text-white transition-colors"
            :disabled="quantity >= product.inStock"
            aria-label="Increase quantity"
          >
            <Plus class="w-4 h-4" />
          </button>
        </div>

        <!-- Add to Bag Primary Button -->
        <button
          @click="handleAddToBag"
          :disabled="product.inStock <= 0"
          class="flex-1 py-3.5 px-6 rounded-xl bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 font-semibold text-xs uppercase tracking-widest transition-all shadow-card flex items-center justify-center gap-2 group disabled:opacity-50"
        >
          <ShoppingBag class="w-4 h-4 transition-transform group-hover:scale-110" />
          <span>Add to Bag • {{ currencyStore.formatPrice(product.priceUsd * quantity) }}</span>
        </button>

        <!-- Wishlist Button -->
        <button
          @click="handleToggleWishlist"
          class="p-3.5 rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-stone-600 dark:text-stone-300 hover:text-red-500 transition-colors shadow-sm"
          :class="{ 'text-red-500 border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/40': isWishlisted }"
          aria-label="Toggle wishlist"
        >
          <Heart class="w-5 h-5" :class="{ 'fill-current': isWishlisted }" />
        </button>
      </div>

      <!-- Express Checkout Note -->
      <div class="flex items-center justify-between text-xs text-stone-400 py-1">
        <span class="flex items-center gap-1.5">
          <Truck class="w-4 h-4 text-kozan-clay" />
          <span>Dispatches within 24–48 hours from Kyoto</span>
        </span>
        <span class="flex items-center gap-1.5">
          <ShieldCheck class="w-4 h-4 text-kozan-clay" />
          <span>Full Transit Insurance Included</span>
        </span>
      </div>
    </div>

    <!-- Accordion Details -->
    <div class="space-y-2 pt-4 border-t border-kozan-border dark:border-kozan-border-dark">
      
      <!-- Accordion: Dimensions & Weight -->
      <div class="border border-kozan-border dark:border-kozan-border-dark rounded-xl overflow-hidden bg-white dark:bg-kozan-dark-surface">
        <button
          @click="isDimensionsOpen = !isDimensionsOpen"
          class="w-full p-4 text-left text-xs font-bold uppercase tracking-wider flex items-center justify-between text-kozan-obsidian dark:text-white"
        >
          <span>Dimensions & Technical Specifications</span>
          <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': isDimensionsOpen }" />
        </button>
        <div v-if="isDimensionsOpen" class="p-4 pt-0 text-xs text-kozan-stone dark:text-stone-300 space-y-2 border-t border-stone-100 dark:border-stone-800">
          <div class="grid grid-cols-2 gap-2 pt-3 font-mono text-[11px]">
            <div>Diameter: <strong class="text-kozan-obsidian dark:text-white">{{ product.dimensions.diameterCm }} cm</strong></div>
            <div>Height: <strong class="text-kozan-obsidian dark:text-white">{{ product.dimensions.heightCm }} cm</strong></div>
            <div>Weight: <strong class="text-kozan-obsidian dark:text-white">{{ product.dimensions.weightGrams }} g</strong></div>
            <div v-if="product.dimensions.capacityMl">Capacity: <strong class="text-kozan-obsidian dark:text-white">{{ product.dimensions.capacityMl }} ml</strong></div>
          </div>
          <p class="text-[10px] text-stone-400 pt-1 italic">
            *As each piece is thrown and trimmed by hand, microscopic variations in diameter (±2mm) and weight occur naturally.
          </p>
        </div>
      </div>

      <!-- Accordion: Features & Firing -->
      <div class="border border-kozan-border dark:border-kozan-border-dark rounded-xl overflow-hidden bg-white dark:bg-kozan-dark-surface">
        <button
          @click="isFeaturesOpen = !isFeaturesOpen"
          class="w-full p-4 text-left text-xs font-bold uppercase tracking-wider flex items-center justify-between text-kozan-obsidian dark:text-white"
        >
          <span>Artisanal Features & Inclusions</span>
          <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': isFeaturesOpen }" />
        </button>
        <div v-if="isFeaturesOpen" class="p-4 pt-0 text-xs text-kozan-stone dark:text-stone-300 border-t border-stone-100 dark:border-stone-800">
          <ul class="space-y-1.5 pt-3 list-disc list-inside">
            <li v-for="(feat, idx) in product.features" :key="idx">
              {{ feat }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Accordion: Care Guide -->
      <div class="border border-kozan-border dark:border-kozan-border-dark rounded-xl overflow-hidden bg-white dark:bg-kozan-dark-surface">
        <button
          @click="isCareOpen = !isCareOpen"
          class="w-full p-4 text-left text-xs font-bold uppercase tracking-wider flex items-center justify-between text-kozan-obsidian dark:text-white"
        >
          <span>Care, Seasoning & Maintenance</span>
          <ChevronDown class="w-4 h-4 transition-transform" :class="{ 'rotate-180': isCareOpen }" />
        </button>
        <div v-if="isCareOpen" class="p-4 pt-0 text-xs text-kozan-stone dark:text-stone-300 border-t border-stone-100 dark:border-stone-800">
          <ul class="space-y-1.5 pt-3 list-disc list-inside">
            <li v-for="(care, idx) in product.careInstructions" :key="idx">
              {{ care }}
            </li>
          </ul>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Star, Minus, Plus, ShoppingBag, Heart, Truck, ShieldCheck, ChevronDown } from 'lucide-vue-next';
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

const quantity = ref(1);
const isDimensionsOpen = ref(true);
const isFeaturesOpen = ref(false);
const isCareOpen = ref(false);

const isWishlisted = computed(() => cartStore.isInWishlist(props.product.id));

const handleToggleWishlist = () => {
  cartStore.toggleWishlist(props.product.id);
  if (isWishlisted.value) {
    toast.success('Wishlist', `${props.product.name} saved to favorites.`);
  } else {
    toast.info('Wishlist', `${props.product.name} removed from favorites.`);
  }
};

const handleAddToBag = () => {
  cartStore.addItem(props.product, quantity.value);
  toast.success('Added to Bag', `${quantity.value}x ${props.product.name} added to your shopping bag.`);
};
</script>

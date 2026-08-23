<template>
  <div v-if="products.length > 0" class="mt-20 pt-12 border-t border-kozan-border dark:border-kozan-border-dark">
    <div class="flex items-center justify-between mb-8">
      <div>
        <span class="text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light block mb-1">
          Complementary Vessels
        </span>
        <h3 class="font-serif-heading text-2xl sm:text-3xl font-light text-kozan-obsidian dark:text-white">
          You May Also Admire
        </h3>
      </div>
      <NuxtLink
        to="/catalog"
        class="text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-white hover:text-kozan-clay transition-colors"
      >
        View All Works →
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductItem } from '~/types';
import ProductCard from '~/components/catalog/ProductCard.vue';

defineProps<{
  products: ProductItem[];
}>();
</script>

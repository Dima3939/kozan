<template>
  <div class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Header -->
    <div class="mb-10 pb-6 border-b border-kozan-border dark:border-kozan-border-dark">
      <div class="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light mb-2">
        <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
        <span>/</span>
        <NuxtLink to="/catalog" class="hover:underline">Collections</NuxtLink>
        <span>/</span>
        <span>{{ categoryTitle }}</span>
      </div>

      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 class="font-serif-heading text-3xl sm:text-5xl font-light text-kozan-obsidian dark:text-white">
            {{ categoryTitle }}
          </h1>
          <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-400 mt-1 max-w-xl font-light">
            {{ categoryDescription }}
          </p>
        </div>

        <NuxtLink
          to="/catalog"
          class="text-xs font-semibold uppercase tracking-wider text-kozan-clay hover:underline"
        >
          View All Categories →
        </NuxtLink>
      </div>
    </div>

    <!-- Products Grid -->
    <div v-if="products.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="py-20 text-center">
      <p class="font-serif text-2xl text-kozan-obsidian dark:text-white mb-2">No pieces currently listed in this category</p>
      <NuxtLink to="/catalog" class="text-xs uppercase font-bold text-kozan-clay hover:underline">
        Explore Full Catalogue
      </NuxtLink>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ProductCard from '~/components/catalog/ProductCard.vue';
import { PRODUCTS_DATA } from '~/server/data/products';

const route = useRoute();
const categoryKey = computed(() => String(route.params.category || ''));

const categoryMap: Record<string, { title: string; desc: string }> = {
  'tea-ware': {
    title: 'Ceremonial Tea Ware & Chawan Bowls',
    desc: 'Matcha bowls, hand-carved Raku vessels, and Tokoname red clay kyusu teapots crafted for meditative tea rituals.'
  },
  'vases-vessels': {
    title: 'Anagama Vases & Sculptural Vessels',
    desc: 'Wood-fired stoneware vases shaped for Ikebana floral arrangements and monumental gallery interiors.'
  },
  'tableware': {
    title: 'Artisanal Tableware & Platters',
    desc: 'Snow Shino serving platters, Oribe cloud plates, and Kohiki fluted coffee cups for everyday culinary elevation.'
  },
  'sake-sets': {
    title: 'Bizen & Karatsu Sake Sets',
    desc: 'Hand-thrown Tokkuri flagons and Guinomi cups with unglazed wood-ash flame marks and spouted carafes.'
  },
  'sculptural': {
    title: 'Sculptural Works & Incense Burners',
    desc: 'Contemporary architectural centerpieces, crater vessels, and wabi-sabi charcoal incense chambers.'
  }
};

const categoryTitle = computed(() => categoryMap[categoryKey.value]?.title || 'Ceramic Collection');
const categoryDescription = computed(() => categoryMap[categoryKey.value]?.desc || 'Handcrafted ceramics.');

const products = computed(() => {
  return PRODUCTS_DATA.filter(p => p.category === categoryKey.value);
});

useHead(() => ({
  title: `${categoryTitle.value} — Kōzan Ceramics`,
  meta: [
    { name: 'description', content: categoryDescription.value }
  ]
}));
</script>

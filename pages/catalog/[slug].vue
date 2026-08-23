<template>
  <div v-if="product" class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Top Breadcrumbs -->
    <nav class="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-stone-400 mb-8">
      <NuxtLink to="/" class="hover:text-kozan-obsidian dark:hover:text-white transition-colors">Home</NuxtLink>
      <span>/</span>
      <NuxtLink to="/catalog" class="hover:text-kozan-obsidian dark:hover:text-white transition-colors">Catalog</NuxtLink>
      <span>/</span>
      <NuxtLink :to="`/collections/${product.category}`" class="hover:text-kozan-obsidian dark:hover:text-white transition-colors">
        {{ product.category.replace('-', ' ') }}
      </NuxtLink>
      <span>/</span>
      <span class="text-kozan-clay truncate">{{ product.name }}</span>
    </nav>

    <!-- Main PDP Hero Split -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <!-- Left: Zoomable Gallery -->
      <div class="lg:col-span-6 sticky top-28">
        <ProductGallery :product="product" />
      </div>

      <!-- Right: Product Information & Purchase CTAs -->
      <div class="lg:col-span-6">
        <ProductInfo :product="product" />
      </div>
    </div>

    <!-- Craftsman Story & Kiln History Section -->
    <CraftsmanStory
      :artisan="product.artisan"
      :story="product.story"
    />

    <!-- Related Ceramic Recommendations -->
    <RelatedProducts :products="relatedProducts" />

  </div>

  <!-- 404 Fallback -->
  <div v-else class="py-24 text-center max-w-lg mx-auto px-4">
    <h2 class="font-serif text-3xl text-kozan-obsidian dark:text-white mb-2">Ceramic Vessel Not Found</h2>
    <p class="text-xs text-kozan-stone dark:text-stone-400 mb-6">
      This piece may have been acquired by a private collector or removed from the kiln inventory.
    </p>
    <NuxtLink
      to="/catalog"
      class="inline-flex items-center px-6 py-3 rounded-full bg-kozan-obsidian text-white text-xs font-semibold uppercase tracking-wider"
    >
      Return to Catalogue
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ProductGallery from '~/components/product/ProductGallery.vue';
import ProductInfo from '~/components/product/ProductInfo.vue';
import CraftsmanStory from '~/components/product/CraftsmanStory.vue';
import RelatedProducts from '~/components/product/RelatedProducts.vue';
import { PRODUCTS_DATA } from '~/server/data/products';

const route = useRoute();
const slug = computed(() => String(route.params.slug || ''));

const product = computed(() => {
  return PRODUCTS_DATA.find(p => p.slug === slug.value || p.id === slug.value);
});

const relatedProducts = computed(() => {
  if (!product.value) return [];
  return PRODUCTS_DATA
    .filter(p => p.id !== product.value?.id && (p.category === product.value?.category || p.isFeatured))
    .slice(0, 3);
});

// JSON-LD Schema.org Structured Data
useHead(() => {
  if (!product.value) return {};
  
  const p = product.value;
  return {
    title: `${p.name} (${p.kanjiName}) — Kōzan Ceramics`,
    meta: [
      { name: 'description', content: p.shortDescription },
      { property: 'og:title', content: `${p.name} — Kōzan Japanese Ceramics` },
      { property: 'og:description', content: p.shortDescription },
      { property: 'og:image', content: p.images.hero },
      { property: 'og:type', content: 'product' }
    ],
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org/',
          '@type': 'Product',
          name: p.name,
          image: [p.images.hero, p.images.detail, p.images.lifestyle],
          description: p.shortDescription,
          brand: {
            '@type': 'Brand',
            name: 'Kōzan'
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: p.priceUsd,
            availability: p.inStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: p.rating,
            reviewCount: p.reviewsCount
          }
        })
      }
    ]
  };
});
</script>

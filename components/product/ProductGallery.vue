<template>
  <div class="space-y-4">
    
    <!-- Main Zoomable Viewport -->
    <div
      ref="containerRef"
      class="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-100 dark:bg-stone-900 border border-kozan-border dark:border-kozan-border-dark cursor-crosshair group select-none"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      @mouseenter="handleMouseEnter"
    >
      <!-- Base Image -->
      <img
        :src="activeImage"
        :alt="product.name"
        class="w-full h-full object-cover object-center transition-opacity duration-300"
      />

      <!-- Desktop Magnifying Lens Preview Overlay -->
      <div
        v-if="isZooming"
        class="hidden sm:block absolute inset-0 pointer-events-none transition-opacity duration-200"
        :style="{
          backgroundImage: `url(${activeImage})`,
          backgroundPosition: `${zoomX}% ${zoomY}%`,
          backgroundSize: '240%',
          backgroundRepeat: 'no-repeat'
        }"
      ></div>

      <!-- Zoom Indicator Pill (Bottom Left) -->
      <div class="absolute bottom-4 left-4 pointer-events-none px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] uppercase font-semibold tracking-wider flex items-center gap-1.5 opacity-80 group-hover:opacity-100">
        <ZoomIn class="w-3.5 h-3.5" />
        <span>Hover to Inspect Clay Grain</span>
      </div>

      <!-- Badge -->
      <div v-if="product.badge" class="absolute top-4 left-4">
        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-kozan-clay text-white shadow-sm">
          {{ product.badge }}
        </span>
      </div>
    </div>

    <!-- Thumbnail Selector Strip -->
    <div class="grid grid-cols-3 gap-3">
      <button
        v-for="(imgUrl, key) in imageList"
        :key="key"
        @click="activeImage = imgUrl"
        class="relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 bg-stone-100 dark:bg-stone-800"
        :class="activeImage === imgUrl ? 'border-kozan-clay ring-2 ring-kozan-clay/20 scale-95' : 'border-transparent opacity-70 hover:opacity-100'"
      >
        <img
          :src="imgUrl"
          :alt="`${product.name} angle ${key}`"
          class="w-full h-full object-cover object-center"
        />
        <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-black/60 text-white backdrop-blur-xs">
          {{ key }}
        </span>
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { ZoomIn } from 'lucide-vue-next';
import type { ProductItem } from '~/types';

const props = defineProps<{
  product: ProductItem;
}>();

const activeImage = ref(props.product.images.hero);
const containerRef = ref<HTMLElement | null>(null);

const isZooming = ref(false);
const zoomX = ref(50);
const zoomY = ref(50);

watch(
  () => props.product,
  (newP) => {
    activeImage.value = newP.images.hero;
  }
);

const imageList = computed(() => ({
  Hero: props.product.images.hero,
  Detail: props.product.images.detail,
  Lifestyle: props.product.images.lifestyle
}));

const handleMouseMove = (e: MouseEvent) => {
  if (!containerRef.value) return;
  const rect = containerRef.value.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  zoomX.value = Math.max(0, Math.min(100, x));
  zoomY.value = Math.max(0, Math.min(100, y));
};

const handleMouseEnter = () => {
  isZooming.value = true;
};

const handleMouseLeave = () => {
  isZooming.value = false;
};
</script>

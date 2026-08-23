<template>
  <header
    class="sticky top-0 z-40 w-full transition-all duration-300 border-b"
    :class="[
      isScrolled
        ? 'bg-kozan-alabaster/95 dark:bg-kozan-dark/95 backdrop-blur-md border-kozan-border/80 dark:border-kozan-border-dark/80 shadow-soft'
        : 'bg-kozan-alabaster/80 dark:bg-kozan-dark/80 backdrop-blur-xs border-transparent'
    ]"
  >
    <!-- Top Announcement Bar -->
    <div class="bg-kozan-obsidian dark:bg-kozan-dark-surface text-white text-[10px] sm:text-[11px] font-medium tracking-wider sm:tracking-widest py-1.5 px-3 text-center border-b border-white/10 flex items-center justify-center gap-1.5 sm:gap-2">
      <span class="inline-block w-1.5 h-1.5 rounded-full bg-kozan-clay-light animate-pulse shrink-0"></span>
      <span class="truncate">FREE WORLDWIDE EXPRESS ON ORDERS OVER {{ formattedThreshold }}</span>
      <span class="hidden md:inline text-stone-400">| CODE: WABI20 FOR 20% OFF</span>
    </div>

    <!-- Main Navigation Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        
        <!-- Left: Navigation Links (Desktop) / Mobile Brand Logo -->
        <div class="flex items-center gap-6">
          <!-- Mobile Brand Logo (Left on Mobile) -->
          <NuxtLink to="/" class="flex flex-col md:hidden group">
            <span class="font-cinzel text-xl font-bold tracking-[0.15em] text-kozan-obsidian dark:text-white transition-colors leading-tight">
              KŌZAN
            </span>
            <span class="text-[8px] tracking-[0.3em] uppercase text-kozan-stone dark:text-kozan-stone-light -mt-0.5">
              光山 • CERAMICS
            </span>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center space-x-7 text-sm font-medium tracking-wide">
            <NuxtLink
              to="/catalog"
              class="text-kozan-obsidian dark:text-stone-200 hover:text-kozan-clay dark:hover:text-kozan-clay-light transition-colors py-2 relative group"
              :class="{ 'text-kozan-clay dark:text-kozan-clay-light font-semibold': $route.path === '/catalog' }"
            >
              Collection
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-kozan-clay transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>

            <NuxtLink
              to="/collections/tea-ware"
              class="text-kozan-obsidian dark:text-stone-200 hover:text-kozan-clay dark:hover:text-kozan-clay-light transition-colors py-2 relative group"
            >
              Tea Ware
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-kozan-clay transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>

            <NuxtLink
              to="/collections/vases-vessels"
              class="text-kozan-obsidian dark:text-stone-200 hover:text-kozan-clay dark:hover:text-kozan-clay-light transition-colors py-2 relative group"
            >
              Vessels
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-kozan-clay transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>

            <NuxtLink
              to="/about"
              class="text-kozan-obsidian dark:text-stone-200 hover:text-kozan-clay dark:hover:text-kozan-clay-light transition-colors py-2 relative group"
              :class="{ 'text-kozan-clay dark:text-kozan-clay-light font-semibold': $route.path === '/about' }"
            >
              Philosophy
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-kozan-clay transition-all duration-300 group-hover:w-full"></span>
            </NuxtLink>
          </nav>
        </div>

        <!-- Center: Brand Logo (Desktop only) -->
        <div class="hidden md:flex items-center justify-center">
          <NuxtLink to="/" class="flex flex-col items-center group">
            <span class="font-cinzel text-2xl sm:text-3xl font-bold tracking-[0.2em] text-kozan-obsidian dark:text-white transition-colors">
              KŌZAN
            </span>
            <span class="text-[9px] tracking-[0.4em] uppercase text-kozan-stone dark:text-kozan-stone-light -mt-1 group-hover:text-kozan-clay transition-colors">
              光山 • CERAMICS
            </span>
          </NuxtLink>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center space-x-2 sm:space-x-4">
          
          <!-- Currency Dropdown (Desktop & Tablet) -->
          <div class="relative hidden sm:block" ref="currencyDropdownRef">
            <button
              @click="isCurrencyMenuOpen = !isCurrencyMenuOpen"
              class="flex items-center gap-1 text-xs font-semibold tracking-wider text-kozan-stone dark:text-stone-300 hover:text-kozan-obsidian dark:hover:text-white px-2 py-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Select currency"
            >
              <span>{{ currencyStore.activeCurrency }}</span>
              <span class="text-stone-400">({{ currencyStore.activeSymbol }})</span>
              <ChevronDown class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': isCurrencyMenuOpen }" />
            </button>

            <!-- Dropdown Menu -->
            <div
              v-if="isCurrencyMenuOpen"
              class="absolute right-0 mt-2 w-32 bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark rounded-xl shadow-card py-1.5 z-50 animate-slide-up"
            >
              <button
                v-for="(rate, code) in currencyStore.rates"
                :key="code"
                @click="selectCurrency(code as any)"
                class="w-full text-left px-3.5 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-stone-100 dark:hover:bg-kozan-dark-elevated transition-colors"
                :class="currencyStore.activeCurrency === code ? 'text-kozan-clay font-bold' : 'text-kozan-obsidian dark:text-stone-300'"
              >
                <span>{{ code }}</span>
                <span class="text-stone-400 font-normal">{{ currencyStore.symbols[code] }}</span>
              </button>
            </div>
          </div>

          <!-- Search Button -->
          <button
            @click="catalogStore.openSearchModal()"
            class="p-1.5 sm:p-2 text-kozan-stone dark:text-stone-300 hover:text-kozan-obsidian dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
            aria-label="Search catalog"
          >
            <Search class="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <!-- Theme Toggle Button (Desktop) -->
          <button
            @click="themeStore.toggleTheme()"
            class="hidden sm:inline-flex p-2 text-kozan-stone dark:text-stone-300 hover:text-kozan-obsidian dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
            :aria-label="themeStore.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <Sun v-if="themeStore.isDark" class="w-5 h-5 text-amber-400" />
            <Moon v-else class="w-5 h-5 text-stone-600" />
          </button>

          <!-- Cart Bag Button with Reactive Count Badge -->
          <button
            @click="cartStore.openDrawer()"
            class="relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:pl-3 sm:pr-4 py-1.5 sm:py-2 rounded-full bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian hover:opacity-90 transition-all shadow-soft group"
            aria-label="Open shopping bag"
          >
            <ShoppingBag class="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:scale-110" />
            <span class="text-[11px] sm:text-xs font-semibold tracking-wider">BAG</span>
            <span
              v-if="cartStore.totalCount > 0"
              class="inline-flex items-center justify-center text-[10px] sm:text-[11px] font-bold px-1.5 py-0.2 rounded-full bg-kozan-clay text-white -ml-0.5"
            >
              {{ cartStore.totalCount }}
            </span>
          </button>

          <!-- Mobile Menu Trigger -->
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="md:hidden p-1.5 text-kozan-obsidian dark:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
          </button>

        </div>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div
      v-if="isMobileMenuOpen"
      class="md:hidden bg-kozan-alabaster dark:bg-kozan-dark border-b border-kozan-border dark:border-kozan-border-dark px-6 py-6 space-y-4 animate-slide-up shadow-card"
    >
      <!-- Navigation Links -->
      <NuxtLink
        to="/catalog"
        @click="isMobileMenuOpen = false"
        class="block text-base font-medium text-kozan-obsidian dark:text-stone-100 hover:text-kozan-clay transition-colors"
      >
        Complete Collection
      </NuxtLink>
      <NuxtLink
        to="/collections/tea-ware"
        @click="isMobileMenuOpen = false"
        class="block text-base font-medium text-kozan-obsidian dark:text-stone-100 hover:text-kozan-clay transition-colors"
      >
        Tea Ware & Matcha Bowls
      </NuxtLink>
      <NuxtLink
        to="/collections/vases-vessels"
        @click="isMobileMenuOpen = false"
        class="block text-base font-medium text-kozan-obsidian dark:text-stone-100 hover:text-kozan-clay transition-colors"
      >
        Artisan Vessels & Vases
      </NuxtLink>
      <NuxtLink
        to="/collections/sake-sets"
        @click="isMobileMenuOpen = false"
        class="block text-base font-medium text-kozan-obsidian dark:text-stone-100 hover:text-kozan-clay transition-colors"
      >
        Sake Sets & Flacons
      </NuxtLink>
      <NuxtLink
        to="/about"
        @click="isMobileMenuOpen = false"
        class="block text-base font-medium text-kozan-obsidian dark:text-stone-100 hover:text-kozan-clay transition-colors"
      >
        Our Story, Kilns & Philosophy
      </NuxtLink>

      <!-- Mobile Currency & Theme Switchers -->
      <div class="pt-4 border-t border-kozan-border dark:border-kozan-border-dark flex items-center justify-between">
        <div>
          <span class="text-xs uppercase font-bold tracking-wider text-stone-400 block mb-1.5">Currency</span>
          <div class="flex items-center gap-1.5">
            <button
              v-for="(rate, code) in currencyStore.rates"
              :key="code"
              @click="selectCurrency(code as any)"
              class="px-2.5 py-1 rounded-md text-xs font-semibold border transition-all"
              :class="currencyStore.activeCurrency === code
                ? 'bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian border-transparent'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700'"
            >
              {{ code }}
            </button>
          </div>
        </div>

        <div class="text-right">
          <span class="text-xs uppercase font-bold tracking-wider text-stone-400 block mb-1.5">Appearance</span>
          <button
            @click="themeStore.toggleTheme()"
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-kozan-border dark:border-kozan-border-dark text-xs font-medium bg-white dark:bg-kozan-dark-surface"
          >
            <Sun v-if="themeStore.isDark" class="w-3.5 h-3.5 text-amber-400" />
            <Moon v-else class="w-3.5 h-3.5 text-stone-600" />
            <span>{{ themeStore.isDark ? 'Dark' : 'Light' }}</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { ShoppingBag, Search, Sun, Moon, ChevronDown, Menu, X } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useCatalogStore } from '~/stores/catalogStore';
import { useThemeStore } from '~/stores/themeStore';
import type { CurrencyCode } from '~/types';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const catalogStore = useCatalogStore();
const themeStore = useThemeStore();

const isScrolled = ref(false);
const isCurrencyMenuOpen = ref(false);
const isMobileMenuOpen = ref(false);
const currencyDropdownRef = ref<HTMLElement | null>(null);

const formattedThreshold = computed(() => {
  return currencyStore.formatPrice(cartStore.freeShippingThresholdUsd);
});

const selectCurrency = (code: CurrencyCode) => {
  currencyStore.setCurrency(code);
  isCurrencyMenuOpen.value = false;
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

const handleClickOutside = (e: MouseEvent) => {
  if (currencyDropdownRef.value && !currencyDropdownRef.value.contains(e.target as Node)) {
    isCurrencyMenuOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', handleClickOutside);
});
</script>

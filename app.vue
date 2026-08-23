<template>
  <div class="min-h-screen flex flex-col bg-kozan-alabaster dark:bg-kozan-dark text-kozan-obsidian dark:text-stone-100 transition-colors duration-300">
    <!-- Top Navbar -->
    <AppNavbar />

    <!-- Main Content Routed View -->
    <main class="flex-1">
      <NuxtPage />
    </main>

    <!-- Slide-over Cart Drawer -->
    <CartDrawer />

    <!-- Search Modal Dialog -->
    <SearchModal />

    <!-- Global Toast Notifications -->
    <UiToast />

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import AppNavbar from '~/components/layout/AppNavbar.vue';
import AppFooter from '~/components/layout/AppFooter.vue';
import CartDrawer from '~/components/layout/CartDrawer.vue';
import SearchModal from '~/components/layout/SearchModal.vue';
import UiToast from '~/components/ui/UiToast.vue';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useThemeStore } from '~/stores/themeStore';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const themeStore = useThemeStore();

onMounted(() => {
  themeStore.initTheme();
  currencyStore.initCurrency();
  cartStore.initCart();
});
</script>

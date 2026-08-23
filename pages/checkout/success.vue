<template>
  <div class="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Success Banner Card -->
    <div class="text-center space-y-4 mb-12">
      <!-- Animated Check Circle -->
      <div class="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-medium animate-bounce-subtle">
        <CheckCircle2 class="w-10 h-10 stroke-[2]" />
      </div>

      <div class="space-y-1">
        <span class="text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light">
          Payment Authorized & Order Confirmed
        </span>
        <h1 class="font-serif-heading text-3xl sm:text-5xl font-light text-kozan-obsidian dark:text-white">
          Arigatō Gozaimasu.
        </h1>
        <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-400 max-w-md mx-auto leading-relaxed">
          Your vessel has been reserved in our Kyoto studio. A dispatch confirmation with air courier tracking has been sent to your email.
        </p>
      </div>

      <!-- Order ID Pill -->
      <div class="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-stone-100 dark:bg-kozan-dark-elevated border border-kozan-border dark:border-kozan-border-dark text-xs font-mono">
        <span class="text-stone-400">Order Number:</span>
        <strong class="text-kozan-obsidian dark:text-white text-sm tracking-wider">{{ orderData?.orderNumber || '#KZ-92841' }}</strong>
      </div>
    </div>

    <!-- Printable Receipt Container -->
    <div class="p-8 sm:p-10 rounded-3xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-card space-y-8 print:border-none print:shadow-none">
      
      <!-- Receipt Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-kozan-border dark:border-kozan-border-dark gap-4">
        <div>
          <span class="font-cinzel text-xl font-bold tracking-[0.2em] text-kozan-obsidian dark:text-white block">
            KŌZAN CERAMICS
          </span>
          <span class="text-[10px] text-stone-400 uppercase tracking-widest block">
            Official Collector Invoice • Kyoto Workshop
          </span>
        </div>

        <div class="text-left sm:text-right text-xs text-kozan-stone dark:text-stone-400 space-y-0.5">
          <p>Date: <strong class="text-kozan-obsidian dark:text-white">{{ currentDate }}</strong></p>
          <p>Payment: <strong class="text-kozan-obsidian dark:text-white">{{ orderData?.paymentSummary?.brand || 'Visa' }} (•••• {{ orderData?.paymentSummary?.last4 || '4242' }})</strong></p>
          <p>Status: <span class="text-emerald-700 dark:text-emerald-400 font-bold uppercase">PAID (STRIPE)</span></p>
        </div>
      </div>

      <!-- Shipping & Dispatch Details -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
        <div class="p-4 rounded-xl bg-stone-50 dark:bg-kozan-dark border border-kozan-border dark:border-kozan-border-dark space-y-1">
          <h4 class="font-bold uppercase tracking-wider text-kozan-obsidian dark:text-white text-[11px] mb-1">
            Shipping Destination
          </h4>
          <p class="font-semibold text-kozan-obsidian dark:text-white">{{ orderData?.shippingAddress?.fullName || 'Alexander Vance' }}</p>
          <p class="text-stone-500 dark:text-stone-400">{{ orderData?.shippingAddress?.addressLine1 || '452 Kyoto Boulevard' }}</p>
          <p class="text-stone-500 dark:text-stone-400">{{ orderData?.shippingAddress?.city || 'San Francisco' }}, {{ orderData?.shippingAddress?.stateProvince || 'CA' }} {{ orderData?.shippingAddress?.postalCode || '94107' }}</p>
          <p class="text-stone-500 dark:text-stone-400">{{ orderData?.shippingAddress?.country || 'United States' }}</p>
          <p class="text-stone-400 pt-1 font-mono">{{ orderData?.shippingAddress?.phone || '+1 (555) 382-9104' }}</p>
        </div>

        <div class="p-4 rounded-xl bg-stone-50 dark:bg-kozan-dark border border-kozan-border dark:border-kozan-border-dark space-y-1">
          <h4 class="font-bold uppercase tracking-wider text-kozan-obsidian dark:text-white text-[11px] mb-1">
            Packaging & Transit
          </h4>
          <p class="font-semibold text-kozan-clay dark:text-kozan-clay-light">{{ orderData?.shippingMethod?.name || 'Standard Insured Airmail' }}</p>
          <p class="text-stone-500 dark:text-stone-400">Estimated Delivery: {{ orderData?.shippingMethod?.deliveryDays || '5–8 business days' }}</p>
          <p class="text-stone-500 dark:text-stone-400 pt-1">Includes signed Paulownia wood Kiribako box & moisture-sealed washi packaging.</p>
        </div>
      </div>

      <!-- Itemized Table -->
      <div class="space-y-4">
        <h4 class="font-cinzel text-xs font-bold uppercase tracking-wider text-kozan-obsidian dark:text-white">
          Purchased Ceramics
        </h4>

        <div class="divide-y divide-kozan-border dark:divide-kozan-border-dark border-y border-kozan-border dark:border-kozan-border-dark">
          <div
            v-for="item in displayItems"
            :key="item.product.id"
            class="py-4 flex items-center justify-between gap-4"
          >
            <div class="flex items-center gap-4">
              <img
                :src="item.product.images.hero"
                :alt="item.product.name"
                class="w-14 h-14 object-cover rounded-lg bg-stone-100 dark:bg-stone-800"
              />
              <div>
                <h5 class="text-sm font-medium text-kozan-obsidian dark:text-white">
                  {{ item.product.name }}
                </h5>
                <p class="text-xs text-stone-400">
                  {{ item.product.clayType }} • {{ item.quantity }}x
                </p>
              </div>
            </div>

            <span class="text-sm font-bold text-kozan-obsidian dark:text-white font-cinzel">
              {{ currencyStore.formatPrice(item.product.priceUsd * item.quantity) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Invoice Summary Totals -->
      <div class="max-w-xs ml-auto space-y-2 text-xs text-kozan-stone dark:text-stone-400 pt-2">
        <div class="flex justify-between">
          <span>Subtotal</span>
          <span class="font-medium text-kozan-obsidian dark:text-white">
            {{ currencyStore.formatPrice(orderData?.subtotalUsd || 260) }}
          </span>
        </div>
        <div v-if="orderData?.discountAmountUsd" class="flex justify-between text-emerald-600">
          <span>Discount ({{ orderData?.couponApplied?.code }})</span>
          <span>-{{ currencyStore.formatPrice(orderData?.discountAmountUsd) }}</span>
        </div>
        <div class="flex justify-between">
          <span>Shipping</span>
          <span class="font-medium text-kozan-obsidian dark:text-white">
            {{ (orderData?.shippingCostUsd || 0) === 0 ? 'FREE' : currencyStore.formatPrice(orderData?.shippingCostUsd || 0) }}
          </span>
        </div>
        <div class="flex justify-between">
          <span>Taxes</span>
          <span class="font-medium text-kozan-obsidian dark:text-white">
            {{ currencyStore.formatPrice(orderData?.taxAmountUsd || 21.45) }}
          </span>
        </div>
        <div class="flex justify-between text-base font-bold text-kozan-obsidian dark:text-white pt-3 border-t border-kozan-border dark:border-kozan-border-dark">
          <span>Total Paid</span>
          <span class="text-lg font-cinzel text-kozan-clay dark:text-kozan-clay-light">
            {{ orderData?.convertedTotal?.formatted || currencyStore.formatPrice(orderData?.totalAmountUsd || 281.45) }}
          </span>
        </div>
      </div>

    </div>

    <!-- Actions (Print & Return to Store) -->
    <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 print:hidden">
      <button
        @click="handlePrint"
        class="w-full sm:w-auto px-6 py-3.5 rounded-full border border-kozan-border dark:border-kozan-border-dark hover:border-kozan-obsidian dark:hover:border-white text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-white flex items-center justify-center gap-2 transition-colors"
      >
        <Printer class="w-4 h-4" />
        <span>Print Receipt / Invoice</span>
      </button>

      <NuxtLink
        to="/catalog"
        class="w-full sm:w-auto px-8 py-3.5 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 text-xs font-semibold uppercase tracking-wider shadow-card flex items-center justify-center gap-2 transition-all"
      >
        <span>Continue Exploring</span>
        <ArrowRight class="w-4 h-4" />
      </NuxtLink>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { CheckCircle2, Printer, ArrowRight } from 'lucide-vue-next';
import { useCheckoutStore } from '~/stores/checkoutStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { PRODUCTS_DATA } from '~/server/data/products';
import confetti from 'canvas-confetti';

const checkoutStore = useCheckoutStore();
const currencyStore = useCurrencyStore();

const orderData = ref<any>(checkoutStore.lastCompletedOrder);

const currentDate = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

const displayItems = computed(() => {
  if (orderData.value?.items && orderData.value.items.length > 0) {
    return orderData.value.items;
  }
  // Fallback demo item if visited directly
  return [
    {
      product: PRODUCTS_DATA[0],
      quantity: 1
    }
  ];
});

const triggerConfetti = () => {
  if (process.client) {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8B6D47', '#A6865E', '#1A1A1A', '#E8E5E0', '#4A3B2C']
    });
  }
};

const handlePrint = () => {
  if (process.client) {
    window.print();
  }
};

onMounted(() => {
  if (!orderData.value && process.client) {
    const saved = localStorage.getItem('kozan_last_order');
    if (saved) {
      try {
        orderData.value = JSON.parse(saved);
      } catch (e) {}
    }
  }

  // Trigger celebration confetti
  setTimeout(() => {
    triggerConfetti();
  }, 300);
});

useHead({
  title: 'Order Confirmed — Kōzan Ceramics',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
});
</script>

<template>
  <div class="sticky top-28 p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-6">
    <div class="flex items-center justify-between pb-4 border-b border-kozan-border dark:border-kozan-border-dark">
      <h3 class="font-cinzel text-sm font-bold tracking-wider uppercase text-kozan-obsidian dark:text-white">
        Order Summary ({{ cartStore.totalCount }})
      </h3>
      <NuxtLink
        to="/catalog"
        class="text-xs text-kozan-clay hover:underline font-medium"
      >
        Edit Bag
      </NuxtLink>
    </div>

    <!-- Items List -->
    <div class="max-h-64 overflow-y-auto space-y-3 pr-1">
      <div
        v-for="item in cartStore.items"
        :key="item.product.id"
        class="flex gap-3 items-center text-xs"
      >
        <div class="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-800">
          <img
            :src="item.product.images.hero"
            :alt="item.product.name"
            class="w-full h-full object-cover"
          />
          <span class="absolute top-0 right-0 px-1 rounded-bl text-[9px] font-bold bg-kozan-obsidian text-white">
            {{ item.quantity }}x
          </span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-medium text-kozan-obsidian dark:text-white truncate">
            {{ item.product.name }}
          </p>
          <p class="text-[11px] text-stone-400 truncate">
            {{ item.product.clayType }}
          </p>
        </div>
        <span class="font-semibold text-kozan-obsidian dark:text-white shrink-0">
          {{ currencyStore.formatPrice(item.product.priceUsd * item.quantity) }}
        </span>
      </div>
    </div>

    <!-- Promo Code Application -->
    <div v-if="!cartStore.appliedCoupon" class="pt-2">
      <div class="flex gap-2">
        <input
          v-model="couponInput"
          type="text"
          placeholder="PROMO CODE"
          class="flex-1 px-3 py-2 text-xs font-mono uppercase rounded-lg border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-1 focus:ring-kozan-clay"
          @keyup.enter="handleApplyCoupon"
        />
        <UiButton
          size="sm"
          variant="secondary"
          :loading="isApplyingCoupon"
          @click="handleApplyCoupon"
        >
          Apply
        </UiButton>
      </div>
    </div>

    <!-- Applied Coupon -->
    <div
      v-else
      class="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs"
    >
      <div class="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
        <Tag class="w-3.5 h-3.5" />
        <span><strong>{{ cartStore.appliedCoupon.code }}</strong> (-{{ cartStore.appliedCoupon.discountPercent }}%)</span>
      </div>
      <button
        @click="cartStore.removeCoupon()"
        class="text-emerald-700 hover:text-red-500 dark:text-emerald-400 font-bold"
      >
        <X class="w-3.5 h-3.5" />
      </button>
    </div>

    <!-- Totals Breakdown -->
    <div class="space-y-2 text-xs text-kozan-stone dark:text-stone-300 pt-4 border-t border-stone-100 dark:border-stone-800">
      <div class="flex justify-between">
        <span>Subtotal</span>
        <span class="font-medium text-kozan-obsidian dark:text-white">
          {{ currencyStore.formatPrice(cartStore.subtotalUsd) }}
        </span>
      </div>

      <div v-if="cartStore.discountUsd > 0" class="flex justify-between text-emerald-600 dark:text-emerald-400">
        <span>Promo Discount</span>
        <span>-{{ currencyStore.formatPrice(cartStore.discountUsd) }}</span>
      </div>

      <div class="flex justify-between">
        <span>Insured Shipping ({{ cartStore.selectedShippingMethod.name }})</span>
        <span v-if="cartStore.shippingCostUsd === 0" class="font-semibold text-emerald-600 dark:text-emerald-400">
          FREE
        </span>
        <span v-else class="font-medium text-kozan-obsidian dark:text-white">
          {{ currencyStore.formatPrice(cartStore.shippingCostUsd) }}
        </span>
      </div>

      <div class="flex justify-between">
        <span>Estimated Luxury Goods Tax</span>
        <span class="font-medium text-kozan-obsidian dark:text-white">
          {{ currencyStore.formatPrice(cartStore.taxAmountUsd) }}
        </span>
      </div>

      <div class="flex justify-between text-base font-bold text-kozan-obsidian dark:text-white pt-4 border-t border-stone-200 dark:border-stone-700">
        <span>Total Due</span>
        <span class="text-xl font-cinzel text-kozan-clay dark:text-kozan-clay-light">
          {{ currencyStore.formatPrice(cartStore.totalAmountUsd) }}
        </span>
      </div>
    </div>

    <!-- Guarantee Badges -->
    <div class="p-3.5 rounded-xl bg-stone-50 dark:bg-kozan-dark border border-kozan-border dark:border-kozan-border-dark space-y-2 text-[11px] text-stone-500 dark:text-stone-400">
      <div class="flex items-center gap-2">
        <ShieldCheck class="w-4 h-4 text-kozan-clay shrink-0" />
        <span>100% Breakage-Free Delivery Guarantee</span>
      </div>
      <div class="flex items-center gap-2">
        <Package class="w-4 h-4 text-kozan-clay shrink-0" />
        <span>Includes Signed Master Potter Kiribako Crate</span>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Tag, X, ShieldCheck, Package } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useToast } from '~/composables/useToast';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const toast = useToast();

const couponInput = ref('');
const isApplyingCoupon = ref(false);

const handleApplyCoupon = async () => {
  if (!couponInput.value.trim()) return;
  isApplyingCoupon.value = true;
  const res = await cartStore.applyCouponCode(couponInput.value);
  isApplyingCoupon.value = false;

  if (res.success) {
    toast.success('Coupon Applied', res.message);
    couponInput.value = '';
  } else {
    toast.error('Coupon Error', res.message);
  }
};
</script>

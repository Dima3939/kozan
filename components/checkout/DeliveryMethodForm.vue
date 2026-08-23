<template>
  <div class="space-y-6">
    <div>
      <h3 class="font-serif text-2xl font-medium text-kozan-obsidian dark:text-white mb-1">
        Select Delivery Speed
      </h3>
      <p class="text-xs text-kozan-stone dark:text-stone-400">
        All parcels are cushioned in biodegradable wood wool and packed within double-wall shock absorbers.
      </p>
    </div>

    <!-- Shipping Methods Radio Options -->
    <div class="space-y-3">
      <div
        v-for="method in SHIPPING_METHODS_DATA"
        :key="method.id"
        @click="cartStore.setShippingMethod(method)"
        class="p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex items-start justify-between gap-4"
        :class="cartStore.selectedShippingMethod.id === method.id
          ? 'bg-white dark:bg-kozan-dark-elevated border-kozan-clay ring-2 ring-kozan-clay/20 shadow-soft'
          : 'bg-white/60 dark:bg-kozan-dark-surface/60 border-kozan-border dark:border-kozan-border-dark hover:border-stone-400'"
      >
        <div class="flex items-start gap-3">
          <input
            type="radio"
            name="shippingMethod"
            :value="method.id"
            :checked="cartStore.selectedShippingMethod.id === method.id"
            class="mt-1 text-kozan-clay focus:ring-kozan-clay"
          />
          <div>
            <div class="flex items-center gap-2">
              <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">
                {{ method.name }}
              </h4>
              <span class="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-kozan-stone dark:text-stone-300 font-mono">
                {{ method.deliveryDays }}
              </span>
            </div>
            <p class="text-xs text-kozan-stone dark:text-stone-400 mt-1 leading-relaxed">
              {{ method.description }}
            </p>
          </div>
        </div>

        <div class="text-right shrink-0">
          <span
            v-if="cartStore.isFreeShippingEligible && method.id === 'standard-insured'"
            class="text-sm font-bold text-emerald-600 dark:text-emerald-400"
          >
            FREE
          </span>
          <span
            v-else
            class="text-sm font-bold font-cinzel text-kozan-obsidian dark:text-white"
          >
            {{ currencyStore.formatPrice(method.priceUsd) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex items-center gap-4 pt-4">
      <button
        @click="checkoutStore.setStep(1)"
        class="px-6 py-4 rounded-full border border-kozan-border dark:border-kozan-border-dark hover:border-kozan-obsidian text-xs font-semibold uppercase tracking-wider text-kozan-stone hover:text-kozan-obsidian dark:hover:text-white transition-colors"
      >
        ← Back
      </button>

      <button
        @click="checkoutStore.setStep(3)"
        class="flex-1 py-4 px-6 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 font-semibold text-xs uppercase tracking-widest transition-all shadow-card flex items-center justify-center gap-2 group"
      >
        <span>Proceed to Payment</span>
        <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useCheckoutStore } from '~/stores/checkoutStore';
import { SHIPPING_METHODS_DATA } from '~/server/data/products';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const checkoutStore = useCheckoutStore();
</script>

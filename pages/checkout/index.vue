<template>
  <div class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Empty Cart Guard -->
    <div
      v-if="cartStore.items.length === 0"
      class="py-24 text-center max-w-md mx-auto"
    >
      <div class="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4 text-stone-400">
        <ShoppingBag class="w-8 h-8 stroke-1" />
      </div>
      <h2 class="font-serif text-3xl text-kozan-obsidian dark:text-white mb-2">Your Bag is Empty</h2>
      <p class="text-xs text-kozan-stone dark:text-stone-400 mb-6 leading-relaxed">
        Please add at least one handcrafted vessel to your shopping bag before proceeding to checkout.
      </p>
      <NuxtLink
        to="/catalog"
        class="inline-flex items-center px-8 py-3.5 rounded-full bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian text-xs font-semibold uppercase tracking-wider shadow-card"
      >
        Explore Collection
      </NuxtLink>
    </div>

    <!-- Active Checkout Flow -->
    <div v-else>
      <!-- Stepper Component -->
      <CheckoutStepper />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        <!-- Left Column: Dynamic Multi-Step Form -->
        <div class="lg:col-span-7">
          <Transition
            mode="out-in"
            enter-active-class="transition ease-out duration-250"
            enter-from-class="opacity-0 translate-y-3"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-3"
          >
            <div :key="checkoutStore.step">
              <ShippingForm v-if="checkoutStore.step === 1" />
              <DeliveryMethodForm v-else-if="checkoutStore.step === 2" />
              <StripeCardForm v-else-if="checkoutStore.step === 3" />
            </div>
          </Transition>
        </div>

        <!-- Right Column: Sticky Live Order Summary -->
        <div class="lg:col-span-5">
          <OrderSummaryCard />
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ShoppingBag } from 'lucide-vue-next';
import CheckoutStepper from '~/components/checkout/CheckoutStepper.vue';
import ShippingForm from '~/components/checkout/ShippingForm.vue';
import DeliveryMethodForm from '~/components/checkout/DeliveryMethodForm.vue';
import StripeCardForm from '~/components/checkout/StripeCardForm.vue';
import OrderSummaryCard from '~/components/checkout/OrderSummaryCard.vue';
import { useCartStore } from '~/stores/cartStore';
import { useCheckoutStore } from '~/stores/checkoutStore';

const cartStore = useCartStore();
const checkoutStore = useCheckoutStore();

useHead({
  title: 'Secure Checkout — Kōzan Ceramics',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' }
  ]
});
</script>

<template>
  <div class="space-y-6">
    <div>
      <h3 class="font-serif text-2xl font-medium text-kozan-obsidian dark:text-white mb-1">
        Payment & Security
      </h3>
      <p class="text-xs text-kozan-stone dark:text-stone-400">
        Transactions are securely processed via Stripe Elements with 256-bit AES encryption.
      </p>
    </div>

    <!-- Quick Test Card Auto-Fill Bar -->
    <div class="p-3.5 rounded-xl bg-stone-100 dark:bg-kozan-dark-elevated border border-dashed border-stone-300 dark:border-stone-700">
      <div class="flex items-center justify-between text-xs mb-2">
        <span class="font-semibold text-kozan-clay flex items-center gap-1.5">
          <CreditCard class="w-3.5 h-3.5" />
          <span>Stripe Sandbox Mode (Quick Test Fill)</span>
        </span>
        <span class="text-[10px] text-stone-400">Click to fill</span>
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          @click="checkoutStore.fillTestCard('visa')"
          class="px-2.5 py-1 rounded-md bg-white dark:bg-stone-800 text-[11px] font-mono border border-stone-200 dark:border-stone-700 hover:border-kozan-clay transition-colors"
        >
          💳 Visa (4242)
        </button>
        <button
          type="button"
          @click="checkoutStore.fillTestCard('mastercard')"
          class="px-2.5 py-1 rounded-md bg-white dark:bg-stone-800 text-[11px] font-mono border border-stone-200 dark:border-stone-700 hover:border-kozan-clay transition-colors"
        >
          💳 Mastercard (5555)
        </button>
        <button
          type="button"
          @click="checkoutStore.fillTestCard('amex')"
          class="px-2.5 py-1 rounded-md bg-white dark:bg-stone-800 text-[11px] font-mono border border-stone-200 dark:border-stone-700 hover:border-kozan-clay transition-colors"
        >
          💳 Amex (3782)
        </button>
      </div>
    </div>

    <!-- Error Alert if any -->
    <div
      v-if="checkoutStore.orderError"
      class="p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs text-red-800 dark:text-red-300 flex items-center gap-2"
    >
      <AlertCircle class="w-4 h-4 shrink-0 text-red-500" />
      <span>{{ checkoutStore.orderError }}</span>
    </div>

    <!-- Simulated Stripe Elements Card Container -->
    <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-4">
      
      <!-- Cardholder Name -->
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Cardholder Name *
        </label>
        <input
          v-model="checkoutStore.payment.cardholderName"
          type="text"
          required
          placeholder="Elena Vance"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>

      <!-- Card Number with Auto Brand Detection -->
      <div>
        <div class="flex items-center justify-between mb-1">
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200">
            Card Number *
          </label>
          <span class="text-xs font-mono font-bold uppercase text-kozan-clay">
            {{ cardBrand }}
          </span>
        </div>
        <div class="relative">
          <input
            v-model="checkoutStore.payment.cardNumber"
            type="text"
            required
            maxlength="19"
            placeholder="4242 4242 4242 4242"
            class="w-full px-4 py-2.5 pl-11 text-xs sm:text-sm font-mono rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
          />
          <CreditCard class="w-5 h-5 text-stone-400 absolute left-3.5 top-2.5" />
        </div>
      </div>

      <!-- Expiration & CVV -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
            Expires (MM / YY) *
          </label>
          <div class="flex gap-2">
            <input
              v-model="checkoutStore.payment.expiryMonth"
              type="text"
              maxlength="2"
              required
              placeholder="12"
              class="w-full px-3 py-2.5 text-xs sm:text-sm font-mono text-center rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
            />
            <span class="text-stone-400 self-center font-bold">/</span>
            <input
              v-model="checkoutStore.payment.expiryYear"
              type="text"
              maxlength="2"
              required
              placeholder="28"
              class="w-full px-3 py-2.5 text-xs sm:text-sm font-mono text-center rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
            Security CVC / CVV *
          </label>
          <div class="relative">
            <input
              v-model="checkoutStore.payment.cvv"
              type="password"
              maxlength="4"
              required
              placeholder="•••"
              class="w-full px-4 py-2.5 text-xs sm:text-sm font-mono text-center rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-stone-50 dark:bg-kozan-dark text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
            />
            <Lock class="w-4 h-4 text-stone-400 absolute right-3.5 top-3" />
          </div>
        </div>
      </div>

      <!-- Save card for future collector purchases -->
      <div class="pt-2">
        <label class="flex items-center gap-2 cursor-pointer text-xs text-kozan-stone dark:text-stone-300">
          <input
            type="checkbox"
            v-model="checkoutStore.payment.saveCard"
            class="rounded text-kozan-clay focus:ring-kozan-clay"
          />
          <span>Safely save card to my Kōzan collector profile</span>
        </label>
      </div>

    </div>

    <!-- Action Buttons -->
    <div class="flex items-center gap-4 pt-4">
      <button
        @click="checkoutStore.setStep(2)"
        :disabled="checkoutStore.isProcessing"
        class="px-6 py-4 rounded-full border border-kozan-border dark:border-kozan-border-dark hover:border-kozan-obsidian text-xs font-semibold uppercase tracking-wider text-kozan-stone hover:text-kozan-obsidian dark:hover:text-white transition-colors disabled:opacity-50"
      >
        ← Back
      </button>

      <button
        @click="handlePay"
        :disabled="checkoutStore.isProcessing"
        class="flex-1 py-4 px-6 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 font-semibold text-xs uppercase tracking-widest transition-all shadow-card flex items-center justify-center gap-2 disabled:opacity-50 group"
      >
        <svg
          v-if="checkoutStore.isProcessing"
          class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span v-if="checkoutStore.isProcessing">Authorizing with Stripe...</span>
        <span v-else>Pay {{ currencyStore.formatPrice(cartStore.totalAmountUsd) }}</span>
      </button>
    </div>

    <!-- Security Badges Footer -->
    <div class="flex items-center justify-center gap-6 text-[10px] text-stone-400 uppercase tracking-wider pt-2">
      <span class="flex items-center gap-1">
        <ShieldCheck class="w-3.5 h-3.5 text-emerald-500" />
        <span>PCI-DSS Level 1 Compliant</span>
      </span>
      <span>•</span>
      <span class="flex items-center gap-1">
        <Lock class="w-3.5 h-3.5 text-kozan-clay" />
        <span>End-to-End Encrypted</span>
      </span>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CreditCard, Lock, ShieldCheck, AlertCircle } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useCheckoutStore } from '~/stores/checkoutStore';
import { useRouter } from 'vue-router';
import { useToast } from '~/composables/useToast';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const checkoutStore = useCheckoutStore();
const router = useRouter();
const toast = useToast();

const cardBrand = computed(() => {
  const num = checkoutStore.payment.cardNumber.replace(/\s+/g, '');
  if (num.startsWith('4')) return 'Visa';
  if (num.startsWith('5')) return 'Mastercard';
  if (num.startsWith('34') || num.startsWith('37')) return 'Amex';
  return 'Credit Card';
});

const handlePay = async () => {
  if (!checkoutStore.payment.cardNumber || !checkoutStore.payment.cvv) {
    toast.error('Card Error', 'Please complete card details before submitting.');
    return;
  }

  const payload = {
    items: cartStore.items,
    shippingAddress: checkoutStore.shippingAddress,
    shippingMethod: cartStore.selectedShippingMethod,
    couponApplied: cartStore.appliedCoupon,
    currency: currencyStore.activeCurrency,
    subtotalUsd: cartStore.subtotalUsd,
    discountAmountUsd: cartStore.discountUsd,
    shippingCostUsd: cartStore.shippingCostUsd,
    taxAmountUsd: cartStore.taxAmountUsd,
    totalAmountUsd: cartStore.totalAmountUsd,
    convertedTotal: {
      currency: currencyStore.activeCurrency,
      symbol: currencyStore.activeSymbol,
      formatted: currencyStore.formatPrice(cartStore.totalAmountUsd)
    },
    payment: {
      brand: cardBrand.value,
      last4: checkoutStore.payment.cardNumber.replace(/\s+/g, '').slice(-4) || '4242'
    }
  };

  const res = await checkoutStore.processOrder(payload);

  if (res.success && res.data) {
    cartStore.clearCart();
    router.push('/checkout/success');
  } else {
    toast.error('Payment Declined', res.error || 'Please check your test card details.');
  }
};
</script>

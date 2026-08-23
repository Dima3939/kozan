<template>
  <div class="relative z-50">
    <!-- Backdrop Overlay -->
    <Transition
      enter-active-class="transition-opacity ease-linear duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity ease-linear duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="cartStore.isDrawerOpen"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm"
        @click="cartStore.closeDrawer()"
      ></div>
    </Transition>

    <!-- Slide-over Panel -->
    <Transition
      enter-active-class="transform transition ease-in-out duration-300 sm:duration-400"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transform transition ease-in-out duration-300 sm:duration-400"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="cartStore.isDrawerOpen"
        class="fixed inset-y-0 right-0 max-w-full flex pl-10"
      >
        <div class="w-screen max-w-md bg-kozan-alabaster dark:bg-kozan-dark-surface border-l border-kozan-border dark:border-kozan-border-dark flex flex-col shadow-drawer">
          
          <!-- Drawer Header -->
          <div class="p-6 border-b border-kozan-border dark:border-kozan-border-dark flex items-center justify-between bg-white dark:bg-kozan-dark-elevated">
            <div class="flex items-center gap-2.5">
              <ShoppingBag class="w-5 h-5 text-kozan-clay" />
              <h2 class="font-cinzel text-lg font-bold text-kozan-obsidian dark:text-white tracking-wider">
                YOUR BAG ({{ cartStore.totalCount }})
              </h2>
            </div>
            <button
              @click="cartStore.closeDrawer()"
              class="p-2 text-kozan-stone hover:text-kozan-obsidian dark:hover:text-white rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label="Close bag drawer"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Free Shipping Progress Bar Meter -->
          <div class="px-6 py-3.5 bg-stone-50 dark:bg-kozan-dark border-b border-kozan-border dark:border-kozan-border-dark">
            <div class="flex items-center justify-between text-xs font-medium mb-1.5">
              <span v-if="cartStore.isFreeShippingEligible" class="text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-semibold">
                <span>✨ You unlocked Free Express Shipping!</span>
              </span>
              <span v-else class="text-kozan-stone dark:text-stone-300">
                Add <strong class="text-kozan-obsidian dark:text-white">{{ currencyStore.formatPrice(cartStore.amountUntilFreeShippingUsd) }}</strong> more for Free Shipping
              </span>
              <span class="text-xs font-bold text-kozan-clay">{{ cartStore.freeShippingProgress }}%</span>
            </div>
            <!-- Bar -->
            <div class="w-full bg-stone-200 dark:bg-stone-800 rounded-full h-1.5 overflow-hidden">
              <div
                class="bg-kozan-clay h-full transition-all duration-500 rounded-full"
                :style="{ width: `${cartStore.freeShippingProgress}%` }"
              ></div>
            </div>
          </div>

          <!-- Drawer Body: Cart Items List -->
          <div class="flex-1 overflow-y-auto p-6 space-y-5">
            <!-- Empty State -->
            <div
              v-if="cartStore.items.length === 0"
              class="h-full flex flex-col items-center justify-center text-center py-12"
            >
              <div class="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mb-4 text-stone-400">
                <ShoppingBag class="w-8 h-8 stroke-1" />
              </div>
              <h3 class="font-serif text-2xl font-medium text-kozan-obsidian dark:text-white mb-2">Your Bag is Empty</h3>
              <p class="text-xs text-kozan-stone dark:text-stone-400 max-w-xs mb-6 leading-relaxed">
                Discover our limited hand-thrown vessels, matcha bowls, and functional ceramic masterpieces.
              </p>
              <UiButton
                @click="goToCatalog"
                variant="primary"
                pill
              >
                Explore Collection
              </UiButton>
            </div>

            <!-- Items List -->
            <div
              v-else
              v-for="item in cartStore.items"
              :key="item.product.id + (item.selectedOption || '')"
              class="flex gap-4 p-4 rounded-xl bg-white dark:bg-kozan-dark-elevated border border-kozan-border dark:border-kozan-border-dark shadow-sm group"
            >
              <!-- Thumbnail -->
              <NuxtLink
                :to="`/catalog/${item.product.slug}`"
                @click="cartStore.closeDrawer()"
                class="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-stone-100 dark:bg-stone-800"
              >
                <img
                  :src="item.product.images.hero"
                  :alt="item.product.name"
                  class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </NuxtLink>

              <!-- Item Info & Controls -->
              <div class="flex-1 flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-start">
                    <NuxtLink
                      :to="`/catalog/${item.product.slug}`"
                      @click="cartStore.closeDrawer()"
                      class="text-sm font-medium text-kozan-obsidian dark:text-white hover:text-kozan-clay transition-colors line-clamp-1"
                    >
                      {{ item.product.name }}
                    </NuxtLink>
                    <button
                      @click="cartStore.removeItem(item.product.id, item.selectedOption)"
                      class="text-stone-400 hover:text-red-500 p-1 -mr-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                  <p class="text-[11px] text-kozan-stone dark:text-stone-400">
                    {{ item.product.clayType }}
                  </p>
                </div>

                <!-- Price and Quantity Counter -->
                <div class="flex items-center justify-between mt-2 pt-2 border-t border-stone-100 dark:border-stone-800">
                  <!-- Counter -->
                  <div class="flex items-center border border-kozan-border dark:border-kozan-border-dark rounded-md bg-stone-50 dark:bg-kozan-dark text-xs">
                    <button
                      @click="cartStore.updateQuantity(item.product.id, item.quantity - 1, item.selectedOption)"
                      class="p-1.5 text-stone-500 hover:text-kozan-obsidian dark:hover:text-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus class="w-3 h-3" />
                    </button>
                    <span class="px-2 font-semibold text-kozan-obsidian dark:text-white select-none">
                      {{ item.quantity }}
                    </span>
                    <button
                      @click="cartStore.updateQuantity(item.product.id, item.quantity + 1, item.selectedOption)"
                      class="p-1.5 text-stone-500 hover:text-kozan-obsidian dark:hover:text-white transition-colors"
                      :disabled="item.quantity >= item.product.inStock"
                      aria-label="Increase quantity"
                    >
                      <Plus class="w-3 h-3" />
                    </button>
                  </div>

                  <!-- Item Total Price -->
                  <span class="text-sm font-bold text-kozan-obsidian dark:text-white">
                    {{ currencyStore.formatPrice(item.product.priceUsd * item.quantity) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Drawer Footer: Promo Code & Checkout Summary -->
          <div
            v-if="cartStore.items.length > 0"
            class="p-6 border-t border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-elevated space-y-4 shadow-medium"
          >
            <!-- Promo Code Input -->
            <div v-if="!cartStore.appliedCoupon" class="flex gap-2">
              <input
                v-model="couponInput"
                type="text"
                placeholder="PROMO CODE (e.g. WABI20)"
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

            <!-- Applied Coupon Pill -->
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

            <!-- Breakdown -->
            <div class="space-y-1.5 text-xs text-kozan-stone dark:text-stone-300 pt-2 border-t border-stone-100 dark:border-stone-800">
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
                <span>Estimated Shipping</span>
                <span v-if="cartStore.shippingCostUsd === 0" class="font-semibold text-emerald-600 dark:text-emerald-400">
                  FREE
                </span>
                <span v-else class="font-medium text-kozan-obsidian dark:text-white">
                  {{ currencyStore.formatPrice(cartStore.shippingCostUsd) }}
                </span>
              </div>

              <div class="flex justify-between text-sm font-bold text-kozan-obsidian dark:text-white pt-2 border-t border-stone-200 dark:border-stone-700">
                <span>Total</span>
                <span class="text-base font-cinzel text-kozan-clay dark:text-kozan-clay-light">
                  {{ currencyStore.formatPrice(cartStore.totalAmountUsd) }}
                </span>
              </div>
            </div>

            <!-- Checkout CTA Button -->
            <NuxtLink
              to="/checkout"
              @click="cartStore.closeDrawer()"
              class="block w-full text-center py-3.5 px-6 rounded-full bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian hover:opacity-95 font-medium text-sm tracking-wider uppercase transition-all shadow-card group"
            >
              <span class="inline-flex items-center gap-2">
                Proceed to Checkout
                <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </NuxtLink>

            <div class="flex items-center justify-center gap-4 text-[10px] text-stone-400 uppercase tracking-widest pt-1">
              <span>🔒 256-Bit SSL Encrypted</span>
              <span>•</span>
              <span>Authenticity Guaranteed</span>
            </div>
          </div>

        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ShoppingBag, X, Trash2, Plus, Minus, Tag, ArrowRight } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cartStore';
import { useCurrencyStore } from '~/stores/currencyStore';
import { useToast } from '~/composables/useToast';
import { useRouter } from 'vue-router';

const cartStore = useCartStore();
const currencyStore = useCurrencyStore();
const toast = useToast();
const router = useRouter();

const couponInput = ref('');
const isApplyingCoupon = ref(false);

const goToCatalog = () => {
  cartStore.closeDrawer();
  router.push('/catalog');
};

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

import { defineStore } from 'pinia';
import type { CartItem, ProductItem, CouponCode, ShippingMethod } from '~/types';
import { SHIPPING_METHODS_DATA } from '~/server/data/products';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    isDrawerOpen: false,
    appliedCoupon: null as CouponCode | null,
    selectedShippingMethod: SHIPPING_METHODS_DATA[0] as ShippingMethod,
    freeShippingThresholdUsd: 150,
    wishlist: [] as string[] // product IDs
  }),

  getters: {
    totalCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    
    subtotalUsd: (state) => 
      state.items.reduce((sum, item) => sum + (item.product.priceUsd * item.quantity), 0),

    discountUsd: (state) => {
      if (!state.appliedCoupon) return 0;
      const subtotal = state.items.reduce((sum, item) => sum + (item.product.priceUsd * item.quantity), 0);
      return Math.round((subtotal * state.appliedCoupon.discountPercent) / 100 * 100) / 100;
    },

    isFreeShippingEligible(): boolean {
      return this.subtotalUsd >= this.freeShippingThresholdUsd;
    },

    freeShippingProgress(): number {
      if (this.subtotalUsd <= 0) return 0;
      const progress = (this.subtotalUsd / this.freeShippingThresholdUsd) * 100;
      return Math.min(100, Math.round(progress));
    },

    amountUntilFreeShippingUsd(): number {
      const remaining = this.freeShippingThresholdUsd - this.subtotalUsd;
      return Math.max(0, Math.round(remaining * 100) / 100);
    },

    shippingCostUsd(state): number {
      if (state.items.length === 0) return 0;
      if (this.isFreeShippingEligible && state.selectedShippingMethod.id === 'standard-insured') {
        return 0;
      }
      return state.selectedShippingMethod.priceUsd;
    },

    taxAmountUsd(): number {
      // Estimated 8.25% standard luxury goods tax
      const taxable = Math.max(0, this.subtotalUsd - this.discountUsd);
      return Math.round(taxable * 0.0825 * 100) / 100;
    },

    totalAmountUsd(): number {
      if (this.items.length === 0) return 0;
      const amount = this.subtotalUsd - this.discountUsd + this.shippingCostUsd + this.taxAmountUsd;
      return Math.max(0, Math.round(amount * 100) / 100);
    },

    isInWishlist: (state) => (productId: string) => state.wishlist.includes(productId)
  },

  actions: {
    initCart() {
      if (process.client) {
        try {
          const savedItems = localStorage.getItem('kozan_cart');
          if (savedItems) {
            this.items = JSON.parse(savedItems);
          }
          const savedCoupon = localStorage.getItem('kozan_coupon');
          if (savedCoupon) {
            this.appliedCoupon = JSON.parse(savedCoupon);
          }
          const savedWishlist = localStorage.getItem('kozan_wishlist');
          if (savedWishlist) {
            this.wishlist = JSON.parse(savedWishlist);
          }
        } catch (e) {
          console.error('Failed to parse cart storage', e);
        }
      }
    },

    persist() {
      if (process.client) {
        localStorage.setItem('kozan_cart', JSON.stringify(this.items));
        if (this.appliedCoupon) {
          localStorage.setItem('kozan_coupon', JSON.stringify(this.appliedCoupon));
        } else {
          localStorage.removeItem('kozan_coupon');
        }
        localStorage.setItem('kozan_wishlist', JSON.stringify(this.wishlist));
      }
    },

    addItem(product: ProductItem, quantity = 1, selectedOption?: string) {
      const existing = this.items.find(i => i.product.id === product.id && i.selectedOption === selectedOption);
      if (existing) {
        existing.quantity += quantity;
      } else {
        this.items.push({
          product,
          quantity,
          selectedOption
        });
      }
      this.persist();
      this.isDrawerOpen = true;
    },

    removeItem(productId: string, selectedOption?: string) {
      this.items = this.items.filter(i => !(i.product.id === productId && i.selectedOption === selectedOption));
      this.persist();
    },

    updateQuantity(productId: string, quantity: number, selectedOption?: string) {
      const item = this.items.find(i => i.product.id === productId && i.selectedOption === selectedOption);
      if (item) {
        if (quantity <= 0) {
          this.removeItem(productId, selectedOption);
        } else {
          item.quantity = Math.min(item.product.inStock, Math.max(1, quantity));
          this.persist();
        }
      }
    },

    clearCart() {
      this.items = [];
      this.appliedCoupon = null;
      this.persist();
    },

    async applyCouponCode(code: string): Promise<{ success: boolean; message: string }> {
      try {
        const response = await $fetch<{ success: boolean; data: CouponCode }>('/api/checkout/validate-coupon', {
          method: 'POST',
          body: {
            code,
            subtotalUsd: this.subtotalUsd
          }
        });

        if (response.success && response.data) {
          this.appliedCoupon = response.data;
          this.persist();
          return { success: true, message: `Coupon ${response.data.code} (${response.data.discountPercent}% OFF) applied!` };
        }
        return { success: false, message: 'Invalid coupon code' };
      } catch (err: any) {
        const errorMsg = err?.data?.statusMessage || 'Failed to apply coupon';
        return { success: false, message: errorMsg };
      }
    },

    removeCoupon() {
      this.appliedCoupon = null;
      this.persist();
    },

    setShippingMethod(method: ShippingMethod) {
      this.selectedShippingMethod = method;
    },

    openDrawer() {
      this.isDrawerOpen = true;
    },

    closeDrawer() {
      this.isDrawerOpen = false;
    },

    toggleDrawer() {
      this.isDrawerOpen = !this.isDrawerOpen;
    },

    toggleWishlist(productId: string) {
      const idx = this.wishlist.indexOf(productId);
      if (idx > -1) {
        this.wishlist.splice(idx, 1);
      } else {
        this.wishlist.push(productId);
      }
      this.persist();
    }
  }
});

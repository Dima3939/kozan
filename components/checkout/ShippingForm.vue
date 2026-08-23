<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div>
      <h3 class="font-serif text-2xl font-medium text-kozan-obsidian dark:text-white mb-1">
        Contact & Shipping Address
      </h3>
      <p class="text-xs text-kozan-stone dark:text-stone-400">
        We dispatch directly via insured air courier from our workshop in Kyoto.
      </p>
    </div>

    <!-- Contact Info -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Full Name *
        </label>
        <input
          v-model="form.fullName"
          type="text"
          required
          placeholder="e.g. Alexander Vance"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Email Address *
        </label>
        <input
          v-model="form.email"
          type="email"
          required
          placeholder="alexander.vance@example.com"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>

      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Phone Number (for Courier Tracking SMS) *
        </label>
        <input
          v-model="form.phone"
          type="tel"
          required
          placeholder="+1 (555) 382-9104"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>
    </div>

    <!-- Street Address -->
    <div class="space-y-4 pt-2">
      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Street Address Line 1 *
        </label>
        <input
          v-model="form.addressLine1"
          type="text"
          required
          placeholder="452 Kyoto Boulevard, Suite 8B"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Apartment, Suite, Unit (Optional)
        </label>
        <input
          v-model="form.addressLine2"
          type="text"
          placeholder="Apartment, Building, Floor"
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        />
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
            City *
          </label>
          <input
            v-model="form.city"
            type="text"
            required
            placeholder="San Francisco"
            class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
            State / Region *
          </label>
          <input
            v-model="form.stateProvince"
            type="text"
            required
            placeholder="CA"
            class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
            Postal Code *
          </label>
          <input
            v-model="form.postalCode"
            type="text"
            required
            placeholder="94107"
            class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
          />
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold uppercase tracking-wider text-kozan-obsidian dark:text-stone-200 mb-1">
          Country / Destination *
        </label>
        <select
          v-model="form.country"
          required
          class="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-kozan-border dark:border-kozan-border-dark bg-white dark:bg-kozan-dark-surface text-kozan-obsidian dark:text-white focus:outline-none focus:ring-2 focus:ring-kozan-clay"
        >
          <option value="United States">United States</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="Japan">Japan (日本)</option>
          <option value="Germany">Germany (Deutschland)</option>
          <option value="France">France</option>
          <option value="Canada">Canada</option>
          <option value="Australia">Australia</option>
          <option value="Switzerland">Switzerland</option>
          <option value="Singapore">Singapore</option>
        </select>
      </div>
    </div>

    <!-- Submit Button -->
    <div class="pt-4">
      <button
        type="submit"
        class="w-full py-4 px-6 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian dark:hover:bg-stone-100 font-semibold text-xs uppercase tracking-widest transition-all shadow-card flex items-center justify-center gap-2 group"
      >
        <span>Continue to Delivery Options</span>
        <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { ArrowRight } from 'lucide-vue-next';
import { useCheckoutStore } from '~/stores/checkoutStore';

const checkoutStore = useCheckoutStore();

const form = reactive({
  fullName: checkoutStore.shippingAddress.fullName,
  email: checkoutStore.shippingAddress.email,
  phone: checkoutStore.shippingAddress.phone,
  addressLine1: checkoutStore.shippingAddress.addressLine1,
  addressLine2: checkoutStore.shippingAddress.addressLine2,
  city: checkoutStore.shippingAddress.city,
  stateProvince: checkoutStore.shippingAddress.stateProvince,
  postalCode: checkoutStore.shippingAddress.postalCode,
  country: checkoutStore.shippingAddress.country
});

const handleSubmit = () => {
  checkoutStore.setShippingAddress(form);
  checkoutStore.setStep(2);
};
</script>

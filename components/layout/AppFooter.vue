<template>
  <footer class="bg-stone-900 text-stone-300 border-t border-stone-800 transition-colors">
    <!-- Value Proposition / Guarantees Banner -->
    <div class="border-b border-stone-800 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 text-center sm:text-left">
        
        <div class="flex items-start gap-4 justify-center sm:justify-start">
          <div class="p-3 rounded-xl bg-stone-800 text-kozan-clay-light shrink-0">
            <Sparkles class="w-6 h-6" />
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white tracking-wide uppercase">100% Handcrafted</h4>
            <p class="text-xs text-stone-400 mt-1 leading-relaxed">Each piece is uniquely thrown and wood-fired by generational Japanese master potters.</p>
          </div>
        </div>

        <div class="flex items-start gap-4 justify-center sm:justify-start">
          <div class="p-3 rounded-xl bg-stone-800 text-kozan-clay-light shrink-0">
            <ShieldCheck class="w-6 h-6" />
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white tracking-wide uppercase">Insured Break-Free Transit</h4>
            <p class="text-xs text-stone-400 mt-1 leading-relaxed">Custom shock-absorbing wooden packaging guarantees flawless delivery or immediate replacement.</p>
          </div>
        </div>

        <div class="flex items-start gap-4 justify-center sm:justify-start">
          <div class="p-3 rounded-xl bg-stone-800 text-kozan-clay-light shrink-0">
            <Globe class="w-6 h-6" />
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white tracking-wide uppercase">Global Express Airmail</h4>
            <p class="text-xs text-stone-400 mt-1 leading-relaxed">Direct courier shipping from Kyoto and Shiga to over 65 countries worldwide.</p>
          </div>
        </div>

        <div class="flex items-start gap-4 justify-center sm:justify-start">
          <div class="p-3 rounded-xl bg-stone-800 text-kozan-clay-light shrink-0">
            <Award class="w-6 h-6" />
          </div>
          <div>
            <h4 class="text-sm font-semibold text-white tracking-wide uppercase">Signed Certificate</h4>
            <p class="text-xs text-stone-400 mt-1 leading-relaxed">Every masterpiece includes an authentic Paulownia wood box (Kiribako) signed by the master.</p>
          </div>
        </div>

      </div>
    </div>

    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-10">
        
        <!-- Brand & Manifesto -->
        <div class="md:col-span-2 space-y-4">
          <NuxtLink to="/" class="inline-block group">
            <span class="font-cinzel text-2xl font-bold tracking-[0.2em] text-white">
              KŌZAN
            </span>
            <span class="block text-[10px] tracking-[0.4em] uppercase text-stone-400 -mt-1">
              光山 • ARTISANAL JAPANESE CERAMICS
            </span>
          </NuxtLink>
          <p class="text-xs text-stone-400 leading-relaxed max-w-sm">
            Bridging centuries-old Japanese kiln traditions with contemporary minimalist spaces. We honor the wabi-sabi philosophy: finding timeless serenity in natural clay imperfections.
          </p>
          <div class="pt-2 text-xs text-stone-500">
            Kyoto Studio • 42 Gojo-zaka, Higashiyama-ku, Kyoto 605-0862
          </div>
        </div>

        <!-- Collections Links -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-widest text-white">Collections</h4>
          <ul class="space-y-2 text-xs text-stone-400">
            <li><NuxtLink to="/collections/tea-ware" class="hover:text-white transition-colors">Tea Ceremony Bowls (Chawan)</NuxtLink></li>
            <li><NuxtLink to="/collections/tea-ware" class="hover:text-white transition-colors">Kyusu Ceramic Teapots</NuxtLink></li>
            <li><NuxtLink to="/collections/vases-vessels" class="hover:text-white transition-colors">Anagama Wood-Fired Vases</NuxtLink></li>
            <li><NuxtLink to="/collections/sake-sets" class="hover:text-white transition-colors">Bizen Flame Sake Sets</NuxtLink></li>
            <li><NuxtLink to="/collections/tableware" class="hover:text-white transition-colors">Omakase Serving Platters</NuxtLink></li>
          </ul>
        </div>

        <!-- Heritage & Support -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-widest text-white">Heritage & Care</h4>
          <ul class="space-y-2 text-xs text-stone-400">
            <li><NuxtLink to="/about" class="hover:text-white transition-colors">The Six Ancient Kilns</NuxtLink></li>
            <li><NuxtLink to="/about" class="hover:text-white transition-colors">Clay Seasoning & Care Guide</NuxtLink></li>
            <li><NuxtLink to="/about" class="hover:text-white transition-colors">Meet the Master Artisans</NuxtLink></li>
            <li><NuxtLink to="/checkout" class="hover:text-white transition-colors">Shipping & Duty Rates</NuxtLink></li>
            <li><a href="mailto:concierge@kozanceramics.com" class="hover:text-white transition-colors">Private Collector Concierge</a></li>
          </ul>
        </div>

        <!-- Newsletter Subscription -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-widest text-white">The Kiln Journal</h4>
          <p class="text-xs text-stone-400 leading-relaxed">
            Receive private notices when new wood-fired kiln firings are uncapped and rare collector vessels become available.
          </p>
          <form @submit.prevent="handleNewsletterSubmit" class="space-y-2">
            <div class="relative">
              <input
                v-model="newsletterEmail"
                type="email"
                required
                placeholder="Enter your email"
                class="w-full px-3.5 py-2.5 text-xs rounded-lg bg-stone-800 border border-stone-700 text-white placeholder:text-stone-500 focus:outline-none focus:ring-1 focus:ring-kozan-clay"
              />
              <button
                type="submit"
                class="absolute right-1 top-1 bottom-1 px-3 bg-kozan-clay hover:bg-kozan-clay-dark text-white rounded-md text-xs font-medium transition-colors"
              >
                Join
              </button>
            </div>
            <p v-if="subscribed" class="text-xs text-emerald-400 font-medium">
              ✓ Welcome to the private collector list.
            </p>
          </form>
        </div>

      </div>

      <!-- Bottom Credits & Copyright -->
      <div class="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
        <p>© {{ new Date().getFullYear() }} KŌZAN Ceramics. All rights reserved. Crafted with precision in Kyoto.</p>
        <div class="flex items-center space-x-6">
          <span>Stripe Certified 256-bit Security</span>
          <span>•</span>
          <span>Apple Pay / GPay Supported</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Sparkles, ShieldCheck, Globe, Award } from 'lucide-vue-next';
import { useToast } from '~/composables/useToast';

const toast = useToast();
const newsletterEmail = ref('');
const subscribed = ref(false);

const handleNewsletterSubmit = () => {
  if (newsletterEmail.value) {
    subscribed.value = true;
    toast.success('Kiln Journal Subscription', 'Thank you for joining our private collector circle.');
    newsletterEmail.value = '';
  }
};
</script>

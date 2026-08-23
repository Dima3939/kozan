<template>
  <div class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <!-- Hero Header -->
    <div class="text-center max-w-3xl mx-auto space-y-4 mb-16">
      <span class="text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light block">
        Kyoto Workshop & Heritage
      </span>
      <h1 class="font-serif-heading text-4xl sm:text-6xl font-light text-kozan-obsidian dark:text-white leading-tight">
        The Spirit of Wabi-Sabi in Ceramic Art
      </h1>
      <p class="text-sm sm:text-base text-kozan-stone dark:text-stone-300 font-light leading-relaxed">
        Founded in the historic Gojo-zaka pottery district of Kyoto, Kōzan honors the ancient Japanese craft of unglazed and wood-ash ceramics.
      </p>
    </div>

    <!-- Editorial Story Split 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
      <div class="lg:col-span-6 space-y-6">
        <div class="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-stone-400">
          <span>Chapter I</span>
          <span>•</span>
          <span>Earth & Clay Selection</span>
        </div>
        <h2 class="font-serif-heading text-3xl sm:text-4xl font-light text-kozan-obsidian dark:text-white">
          Mountain Earth Aged for Decades
        </h2>
        <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
          We harvest mountain sediment from historic clay pits across Shigaraki, Bizen, and Kyoto. Unlike industrial ceramics that rely on chemically bleached powders, our clay rests in subterranean maturation vaults for years to allow microorganisms to awaken its plasticity and thermal resistance.
        </p>
        <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
          When thrown on the wheel, the coarse iron grains and feldspar fragments naturally migrate to the surface, giving every rim its signature tactile warmth.
        </p>
      </div>

      <div class="lg:col-span-6">
        <div class="rounded-3xl overflow-hidden shadow-card aspect-[4/3] bg-stone-200 dark:bg-stone-800">
          <img
            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&auto=format&fit=crop&q=85"
            alt="Master potter preparing natural Kyoto clay"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- Editorial Story Split 2 -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
      <div class="lg:col-span-6 lg:order-2 space-y-6">
        <div class="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-stone-400">
          <span>Chapter II</span>
          <span>•</span>
          <span>The Fire & Anagama Kiln</span>
        </div>
        <h2 class="font-serif-heading text-3xl sm:text-4xl font-light text-kozan-obsidian dark:text-white">
          Seven Days of Unbroken Flame
        </h2>
        <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
          Our single-chamber Anagama tunnel kiln is stoked day and night for 168 continuous hours with seasoned Japanese red pine (Akamatsu). At temperatures exceeding 1,350°C, flaming wood ash billows through the tunnel and settles organically upon the glowing vessels.
        </p>
        <p class="text-xs sm:text-sm text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
          The ash melts into natural amber, olive, and charcoal glass vitrification. No two firings—and no two cups—will ever yield the same glaze pattern.
        </p>
      </div>

      <div class="lg:col-span-6 lg:order-1">
        <div class="rounded-3xl overflow-hidden shadow-card aspect-[4/3] bg-stone-200 dark:bg-stone-800">
          <img
            src="https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=1000&auto=format&fit=crop&q=85"
            alt="Anagama wood fired vase with natural ash glaze"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- Six Ancient Kilns Grid -->
    <div class="py-12 border-t border-kozan-border dark:border-kozan-border-dark">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light block mb-1">
          Traditions We Honor
        </span>
        <h3 class="font-serif-heading text-3xl font-light text-kozan-obsidian dark:text-white">
          Japan’s Six Ancient Kilns (Rokkoyō)
        </h3>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">01 • BIZEN (備前)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Unglazed Iron Clay</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Famous for scarlet Hidasuki straw patterns and natural heavy vitrification.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">02 • SHIGARAKI (信楽)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Granular Feldspar Stoneware</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Coarse white quartz pebbles that blossom through warm reddish clay bodies.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">03 • TOKONAME (常滑)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Red Shudei Tea Pots</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Rich in iron oxide minerals that mellow green tea astringency and deepen umami.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">04 • TANBA (丹波)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Tenmoku & Ash Drops</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Dark iron-silt stoneware fired in sloped hill climbing kilns (Noborigama).
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">05 • ECHIZEN (越前)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Massive Water Jars</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            Earthy spiral-coiled storage vessels capable of holding liquid for centuries.
          </p>
        </div>

        <div class="p-6 rounded-2xl bg-white dark:bg-kozan-dark-surface border border-kozan-border dark:border-kozan-border-dark shadow-soft space-y-2">
          <span class="text-xs font-bold text-kozan-clay">06 • SETO (瀬戸)</span>
          <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Glazed Porcelain Art</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
            The cradle of classic Japanese yellow ash and iron underglaze ceramics.
          </p>
        </div>
      </div>
    </div>

    <!-- Bottom CTA -->
    <div class="mt-16 text-center">
      <NuxtLink
        to="/catalog"
        class="inline-flex items-center px-8 py-4 rounded-full bg-kozan-obsidian hover:bg-black text-white dark:bg-white dark:text-kozan-obsidian text-xs font-semibold uppercase tracking-widest shadow-card"
      >
        <span>Explore the Masterpiece Catalog</span>
      </NuxtLink>
    </div>

  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Philosophy & Kilns — Kōzan Ceramics',
  meta: [
    {
      name: 'description',
      content: 'Learn about the ancient Japanese kiln traditions, Wabi-Sabi philosophy, and master potters behind Kōzan ceramics.'
    }
  ]
});
</script>

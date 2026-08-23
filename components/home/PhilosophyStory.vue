<template>
  <section class="py-24 bg-stone-100/70 dark:bg-kozan-dark-surface/60 border-y border-kozan-border dark:border-kozan-border-dark transition-colors relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <!-- Left Visual Collage -->
        <div class="lg:col-span-6 relative">
          <div class="relative grid grid-cols-2 gap-4">
            <div class="space-y-4">
              <div class="rounded-2xl overflow-hidden shadow-card aspect-[3/4] bg-stone-200 dark:bg-stone-800">
                <img
                  src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=85"
                  alt="Potter hands shaping raw clay on wooden wheel"
                  class="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div class="p-4 rounded-xl bg-white dark:bg-kozan-dark-elevated border border-kozan-border dark:border-kozan-border-dark shadow-sm">
                <p class="text-xs font-semibold text-kozan-clay">Anagama Wood Firing</p>
                <p class="text-[11px] text-kozan-stone dark:text-stone-400 mt-0.5">7 days of non-stop feeding with red pine timber</p>
              </div>
            </div>

            <div class="space-y-4 pt-8">
              <div class="p-4 rounded-xl bg-kozan-obsidian text-white dark:bg-white dark:text-kozan-obsidian shadow-sm">
                <p class="font-serif text-lg italic">"Wabi-Sabi"</p>
                <p class="text-[11px] opacity-80 mt-0.5">Finding beauty in natural impermanence and earthen imperfection.</p>
              </div>
              <div class="rounded-2xl overflow-hidden shadow-card aspect-[3/4] bg-stone-200 dark:bg-stone-800">
                <img
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=85"
                  alt="Traditional Japanese tea ceremony setting with matcha bowl"
                  class="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content & Artisan Manifesto -->
        <div class="lg:col-span-6 space-y-6">
          <div class="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-kozan-clay dark:text-kozan-clay-light">
            <span>Heritage & Philosophy</span>
            <span>•</span>
            <span>侘び寂び</span>
          </div>

          <h2 class="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-light text-kozan-obsidian dark:text-white leading-tight">
            Not Mass Production.<br />
            <span class="italic font-normal text-kozan-clay dark:text-kozan-clay-light">Living Functional Art.</span>
          </h2>

          <p class="text-sm sm:text-base text-kozan-stone dark:text-stone-300 leading-relaxed font-light">
            Every piece at Kōzan begins with mountain clay harvested from historic mineral veins in Shigaraki, Kyoto, and Bizen. We reject chemical glazes and automated casting. Instead, we let the spontaneous interaction of natural wood ash, blazing flame, and potter palms craft an unrepeatable fingerprint on every rim.
          </p>

          <!-- 3 Principles List -->
          <div class="space-y-4 pt-2">
            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-full bg-kozan-clay/10 dark:bg-kozan-clay/20 text-kozan-clay dark:text-kozan-clay-light flex items-center justify-center font-cinzel font-bold text-xs shrink-0 mt-0.5">
                01
              </div>
              <div>
                <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Living Patina (Nanabake)</h4>
                <p class="text-xs text-kozan-stone dark:text-stone-400 mt-0.5 leading-relaxed">
                  Ceramics that evolve with daily rituals. Over months of tea and coffee brewing, micro-glaze textures deepen and record personal memories.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-full bg-kozan-clay/10 dark:bg-kozan-clay/20 text-kozan-clay dark:text-kozan-clay-light flex items-center justify-center font-cinzel font-bold text-xs shrink-0 mt-0.5">
                02
              </div>
              <div>
                <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Ancient Kiln Mastery</h4>
                <p class="text-xs text-kozan-stone dark:text-stone-400 mt-0.5 leading-relaxed">
                  Wood-fired for up to 240 hours at 1,350°C in single-tunnel Anagama kilns built into hillside contours.
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-8 h-8 rounded-full bg-kozan-clay/10 dark:bg-kozan-clay/20 text-kozan-clay dark:text-kozan-clay-light flex items-center justify-center font-cinzel font-bold text-xs shrink-0 mt-0.5">
                03
              </div>
              <div>
                <h4 class="text-sm font-semibold text-kozan-obsidian dark:text-white">Signed Kiribako Presentation</h4>
                <p class="text-xs text-kozan-stone dark:text-stone-400 mt-0.5 leading-relaxed">
                  Each vessel arrives nestled in a handcrafted Paulownia wood storage box hand-inked with the master potter's seal.
                </p>
              </div>
            </div>
          </div>

          <div class="pt-4">
            <NuxtLink
              to="/about"
              class="inline-flex items-center text-xs font-bold uppercase tracking-widest text-kozan-obsidian dark:text-white hover:text-kozan-clay transition-colors group"
            >
              <span>Read the Full Workshop Story</span>
              <span class="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </NuxtLink>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
</script>

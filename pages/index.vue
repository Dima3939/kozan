<template>
  <div>
    <!-- Hero Lookbook -->
    <HeroLookbook />

    <!-- Curated Masterpiece Grid -->
    <MasterpieceGrid />

    <!-- Wabi-Sabi Philosophy & Kiln Section -->
    <PhilosophyStory />

    <!-- Collector Testimonials & Press Mentions -->
    <TestimonialsTrust />
  </div>
</template>

<script setup lang="ts">
import HeroLookbook from '~/components/home/HeroLookbook.vue';
import MasterpieceGrid from '~/components/home/MasterpieceGrid.vue';
import PhilosophyStory from '~/components/home/PhilosophyStory.vue';
import TestimonialsTrust from '~/components/home/TestimonialsTrust.vue';

useHead({
  title: 'Kōzan (光山) — Handcrafted Artisanal Japanese Ceramics',
  meta: [
    {
      name: 'description',
      content: 'Experience bespoke Japanese ceramic vessels, matcha tea bowls, and functional art hand-thrown by generational masters in Kyoto and Shigaraki.'
    }
  ]
});
</script>

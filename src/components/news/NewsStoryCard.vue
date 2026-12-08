<script setup lang="ts">
import { ArrowRightIcon } from '@lucide/vue';
import type { NewsStory } from '../../types/news';

defineProps<{
  story: NewsStory;
}>();
</script>

<template>
  <article
    class="group overflow-hidden rounded-2xl border border-border/30 bg-background transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
  >
    <div
      :class="story.artwork"
      class="relative flex aspect-[16/10] items-end overflow-hidden bg-gradient-to-br p-4 sm:p-5"
      role="img"
      :aria-label="`Illustrated image placeholder for ${story.category} story`"
    >
      <span class="absolute -right-8 -top-12 size-40 rounded-full border border-primary/15 transition-transform duration-500 group-hover:scale-110" />
      <span class="absolute -right-2 -top-6 size-28 rounded-full bg-white/20 dark:bg-white/5" />
      <span class="absolute left-4 top-4 rounded-full border border-primary/15 bg-background/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-primary backdrop-blur-sm">
        {{ story.category }}
      </span>
      <span class="relative text-3xl font-black tracking-tight text-primary/65 sm:text-4xl">{{ story.initials }}</span>
      <span class="absolute bottom-5 right-5 size-2 rounded-full bg-primary/40" aria-hidden="true" />
    </div>
    <div class="p-4 sm:p-5">
      <p class="text-[10px] font-medium text-text/50">{{ story.time }}</p>
      <h3 class="mt-2 line-clamp-2 text-base font-bold leading-snug text-text transition group-hover:text-primary sm:text-lg">
        {{ story.title }}
      </h3>
      <p class="mt-2 line-clamp-2 text-xs leading-5 text-text/60 sm:text-sm">{{ story.summary }}</p>
      <span class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
        Read story
        <ArrowRightIcon class="size-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </div>
  </article>
</template>

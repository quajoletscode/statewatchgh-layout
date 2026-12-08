<script setup lang="ts">
import { ArrowRightIcon, TrendingUpIcon } from '@lucide/vue';
import { useId } from 'vue';
import type { NewsStory } from '../../types/news';

const mostReadTitleId = useId();

defineProps<{
  stories: NewsStory[];
  mostRead: string[];
}>();
</script>

<template>
  <section id="latest" class="scroll-mt-44">
    <div class="mb-5 flex items-end justify-between gap-4 sm:mb-6">
      <div>
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Stay informed</p>
        <h2 class="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">The latest</h2>
      </div>
      <a href="#latest" class="group inline-flex items-center gap-1.5 pb-1 text-xs font-semibold text-primary hover:text-tertiary">
        All stories
        <ArrowRightIcon class="size-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </div>

    <div class="grid gap-8 xl:grid-cols-[minmax(0,1fr)_260px]">
      <div class="divide-y divide-border/30">
        <article
          v-for="(story, index) in stories"
          :key="story.title"
          class="group grid grid-cols-[36px_minmax(0,1fr)] gap-3 py-5 first:pt-0 sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-4"
        >
          <span class="pt-1 text-xs font-semibold tabular-nums text-text/35">0{{ index + 1 }}</span>
          <div class="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1fr)_120px] sm:items-center">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-bold uppercase tracking-[0.15em]">
                <span class="text-primary">{{ story.category }}</span>
                <span class="size-1 rounded-full bg-border/60" aria-hidden="true" />
                <span class="font-medium tracking-normal text-text/45">{{ story.time }}</span>
              </div>
              <a href="#latest">
                <h3 class="mt-2 text-base font-bold leading-snug text-text transition group-hover:text-primary sm:text-lg">
                  {{ story.title }}
                </h3>
              </a>
              <p class="mt-1.5 line-clamp-2 text-xs leading-5 text-text/60 sm:text-sm">{{ story.summary }}</p>
            </div>
            <div
              :class="story.artwork"
              class="relative hidden aspect-[4/3] items-end overflow-hidden rounded-xl p-3 sm:flex"
              role="img"
              :aria-label="`Illustrated image placeholder for ${story.category} news`"
            >
              <span class="absolute -right-5 -top-7 size-24 rounded-full border border-primary/20" />
              <span class="relative text-xl font-black tracking-tight text-primary/75">{{ story.initials }}</span>
            </div>
          </div>
        </article>
      </div>

      <aside
        class="h-fit rounded-2xl border border-border/30 bg-background p-5 sm:p-6"
        :aria-labelledby="mostReadTitleId"
      >
        <div class="flex items-center gap-2 text-primary">
          <TrendingUpIcon class="size-4" aria-hidden="true" />
          <p class="text-[10px] font-bold uppercase tracking-[0.16em]">Reader favorites</p>
        </div>
        <h3 :id="mostReadTitleId" class="mt-2 text-lg font-bold tracking-tight text-text">Most read</h3>
        <ol class="mt-4 divide-y divide-border/30">
          <li v-for="(story, index) in mostRead" :key="story" class="flex gap-3 py-3 first:pt-0 last:pb-0">
            <span class="text-xl font-bold leading-none text-primary/45">0{{ index + 1 }}</span>
            <a href="#latest" class="text-xs font-semibold leading-5 text-text/80 transition hover:text-primary">
              {{ story }}
            </a>
          </li>
        </ol>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue';
import type { NewsStory } from '../../types/news';
import NewsStoryCard from './NewsStoryCard.vue';

const props = defineProps<{
  stories: NewsStory[];
  heading?: string;
  searchQuery?: string;
}>();

const pageSize = 6;
const currentPage = ref(1);
const gridId = useId();
const headingId = `${gridId}-title`;
const pageCount = computed(() => Math.max(1, Math.ceil(props.stories.length / pageSize)));
const paginatedStories = computed(() => {
  const start = (currentPage.value - 1) * pageSize;
  return props.stories.slice(start, start + pageSize);
});
const firstVisibleStory = computed(() =>
  props.stories.length ? (currentPage.value - 1) * pageSize + 1 : 0,
);
const lastVisibleStory = computed(() => Math.min(currentPage.value * pageSize, props.stories.length));
const pages = computed(() => Array.from({ length: pageCount.value }, (_, index) => index + 1));

watch(pageCount, (count) => {
  if (currentPage.value > count) currentPage.value = count;
});

const goToPage = (page: number) => {
  currentPage.value = Math.min(Math.max(page, 1), pageCount.value);
};
</script>

<template>
  <section id="search-results" class="scroll-mt-44" :aria-labelledby="headingId">
    <div class="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">More perspectives</p>
        <h2 :id="headingId" class="mt-1 text-2xl font-bold tracking-tight text-text sm:text-3xl">
          {{ heading ?? 'More stories to explore' }}
        </h2>
      </div>
      <p v-if="searchQuery" class="text-xs text-text/55">
        Results for “{{ searchQuery }}”
      </p>
      <p v-else class="text-xs text-text/55">
        Showing {{ firstVisibleStory }}–{{ lastVisibleStory }} of {{ stories.length }} stories
      </p>
    </div>

    <div v-if="paginatedStories.length" :id="gridId" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <NewsStoryCard v-for="story in paginatedStories" :key="story.title" :story="story" />
    </div>

    <p
      v-else
      :id="gridId"
      class="rounded-2xl border border-border/30 bg-primary/5 px-5 py-8 text-center text-sm text-text/65"
      role="status"
    >
      No stories matched “{{ searchQuery }}”. Try another topic or keyword.
    </p>

    <nav
      v-if="stories.length > pageSize"
      class="mt-7 flex flex-wrap items-center justify-center gap-2"
      aria-label="News stories pagination"
    >
      <button
        type="button"
        class="rounded-full border border-border/35 px-4 py-2.5 text-xs font-semibold text-text/70 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="currentPage === 1"
        aria-label="Go to previous page of stories"
        :aria-controls="gridId"
        @click="goToPage(currentPage - 1)"
      >
        Previous
      </button>
      <button
        v-for="page in pages"
        :key="page"
        type="button"
        class="size-10 rounded-full border text-xs font-bold transition"
        :class="
          currentPage === page
            ? 'border-primary bg-primary text-white shadow-sm'
            : 'border-border/35 text-text/70 hover:border-primary/40 hover:bg-primary/10 hover:text-primary'
        "
        :aria-label="`Go to page ${page}`"
        :aria-current="currentPage === page ? 'page' : undefined"
        :aria-controls="gridId"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>
      <button
        type="button"
        class="rounded-full border border-border/35 px-4 py-2.5 text-xs font-semibold text-text/70 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
        :disabled="currentPage === pageCount"
        aria-label="Go to next page of stories"
        :aria-controls="gridId"
        @click="goToPage(currentPage + 1)"
      >
        Next
      </button>
    </nav>
  </section>
</template>

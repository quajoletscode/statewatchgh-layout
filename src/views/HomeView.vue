<script setup lang="ts">
  import { ArrowRightIcon, Clock3Icon, PlayIcon } from '@lucide/vue';
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import LatestStoriesSection from '../components/news/LatestStoriesSection.vue';
  import NewsStoriesSection from '../components/news/NewsStoriesSection.vue';
  import type { NewsStory } from '../types/news';

  const route = useRoute();
  const searchQuery = computed(() =>
    typeof route.query.q === 'string' ? route.query.q.trim() : '',
  );
  const today = new Intl.DateTimeFormat('en-GH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  const categories = [
    'Ghana',
    'Africa',
    'Business',
    'Politics',
    'Youth & Society',
    'Culture',
    'Sports',
    'World',
  ];

  const latestStories: NewsStory[] = [
    {
      category: 'Ghana',
      time: '12 min ago',
      title: 'The issues shaping everyday life across Ghana',
      summary: 'A closer look at the people, policies and local stories moving the national conversation.',
      artwork: 'bg-primary/15',
      initials: 'GH',
    },
    {
      category: 'Business',
      time: '38 min ago',
      title: 'Small businesses find new ways to grow',
      summary: 'Meet the entrepreneurs adapting to a changing economy and building for what comes next.',
      artwork: 'bg-tertiary/20',
      initials: 'BU',
    },
    {
      category: 'Africa',
      time: '1 hr ago',
      title: 'Across the continent: ideas, people and possibility',
      summary: 'The developments and perspectives connecting communities throughout Africa.',
      artwork: 'bg-primary/10',
      initials: 'AF',
    },
  ];

  const mostRead = [
    'What readers are asking about the cost of living',
    'Five Ghanaian creatives to keep on your radar',
    'The weekend guide: culture, food and events',
  ];

  const newsStories: NewsStory[] = [
    {
      category: 'Politics',
      time: 'Today',
      title: 'A guide to the policy conversations worth following',
      summary: 'The questions, decisions and public voices shaping the next chapter of civic life.',
      initials: 'PO',
      artwork: 'from-primary/20 via-primary/5 to-tertiary/20',
    },
    {
      category: 'Youth & Society',
      time: 'Today',
      title: 'Young voices are reshaping community conversations',
      summary: 'Meet the people creating new spaces for ideas, action and connection.',
      initials: 'YS',
      artwork: 'from-tertiary/25 via-primary/10 to-primary/5',
    },
    {
      category: 'World',
      time: 'Today',
      title: 'Global shifts and what they could mean for the region',
      summary: 'A clear-eyed look at international developments and their local context.',
      initials: 'WO',
      artwork: 'from-primary/15 via-tertiary/10 to-tertiary/25',
    },
    {
      category: 'Culture',
      time: 'Yesterday',
      title: 'The artists keeping tradition in motion',
      summary: 'A new generation finds fresh ways to honour and reinterpret cultural heritage.',
      initials: 'CU',
      artwork: 'from-tertiary/20 via-primary/10 to-primary/20',
    },
    {
      category: 'Sports',
      time: 'Yesterday',
      title: 'Beyond the score: the stories behind the game',
      summary: 'The people, preparation and community spirit that make sport matter.',
      initials: 'SP',
      artwork: 'from-primary/20 via-tertiary/10 to-primary/5',
    },
    {
      category: 'Special Reports',
      time: 'Yesterday',
      title: 'Inside the questions facing fast-growing cities',
      summary: 'From housing to public space, explore the choices shaping urban life.',
      initials: 'SR',
      artwork: 'from-primary/10 via-primary/20 to-tertiary/20',
    },
    {
      category: 'Business',
      time: 'Earlier this week',
      title: 'The next wave of ideas from local entrepreneurs',
      summary: 'A look at the practical thinking and ambition driving new ventures.',
      initials: 'BU',
      artwork: 'from-tertiary/20 via-primary/5 to-primary/20',
    },
    {
      category: 'Environment',
      time: 'Earlier this week',
      title: 'How climate conversations are changing local planning',
      summary: 'Communities and decision-makers consider what a resilient future looks like.',
      initials: 'EN',
      artwork: 'from-primary/20 via-tertiary/15 to-primary/10',
    },
    {
      category: 'Diaspora',
      time: 'Earlier this week',
      title: 'Building new connections across the diaspora',
      summary: 'The projects and partnerships bringing people, skills and ideas together.',
      initials: 'DI',
      artwork: 'from-tertiary/15 via-primary/15 to-primary/20',
    },
  ];

  const visibleNewsStories = computed(() => {
    if (!searchQuery.value) return newsStories;

    const query = searchQuery.value.toLocaleLowerCase();
    return [...latestStories, ...newsStories].filter((story) =>
      [story.category, story.title, story.summary].some((value) =>
        value.toLocaleLowerCase().includes(query),
      ),
    );
  });
</script>

<template>
  <section
    class="flex flex-col justify-between gap-4 border-b border-border/30 pb-6 pt-7 sm:flex-row sm:items-end sm:pt-9">
    <div>
      <p class="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-xs">
        <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
        Independent journalism · Ghana &amp; beyond
      </p>
      <h1 class="max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight text-text sm:text-4xl lg:text-5xl">
        The stories shaping <span class="text-primary">our world.</span>
      </h1>
      <p class="mt-3 max-w-2xl text-sm leading-6 text-text/65 sm:text-base">
        News, insight and perspectives from Ghana, across Africa and around the globe.
      </p>
    </div>
    <p class="shrink-0 text-xs font-medium text-text/55 sm:pb-1">{{ today }}</p>
  </section>

  <a href="#latest"
    class="group flex flex-col gap-3 rounded-2xl border border-border/30 bg-background px-4 py-3 shadow-sm transition hover:border-primary/35 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
    aria-label="Read the latest StateWatch updates">
    <span
      class="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-red-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
      <span class="size-1.5 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
      The latest
    </span>
    <span class="text-sm font-medium leading-5 text-text/80">
      Follow the conversations and developments that matter — updated throughout the day.
    </span>
    <ArrowRightIcon class="hidden size-4 shrink-0 text-primary transition group-hover:translate-x-1 sm:ml-auto sm:block"
      aria-hidden="true" />
  </a>
  <!-- Ad slot TOP -->
  <div class="space-y-9 sm:space-y-12">
    <section class="hidden pt-6 md:block" aria-label="Advertisement">
      <div class="ad-slot h-55 w-full rounded-2xl">
        <div>
          <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
          <p class="mt-1 text-xs font-medium">Desktop / Tablet Leaderboard · 970 × 250</p>
        </div>
      </div>
    </section>

    <section class="pt-4 md:hidden" aria-label="Advertisement">
      <div class="ad-slot h-25 w-full rounded-2xl">
        <div>
          <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
          <p class="mt-1 text-xs font-medium">Mobile Banner · 320 × 100</p>
        </div>
      </div>
    </section>


    <section class="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.9fr)] lg:gap-7" aria-label="Top stories">
      <article class="group min-w-0">
        <a href="#latest" class="block">
          <div
            class="relative isolate aspect-16/10 overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary to-tertiary text-white shadow-lg shadow-primary/15 sm:aspect-video"
            role="img" aria-label="Illustrated cover artwork placeholder for the lead story">
            <div class="absolute -right-14 -top-24 size-72 rounded-full border border-white/15 sm:size-96" />
            <div class="absolute -right-5 -top-14 size-56 rounded-full border border-white/15 sm:size-72" />
            <div class="absolute -bottom-28 left-[28%] size-72 rounded-full bg-white/10 blur-2xl sm:size-96" />
            <div class="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-white/5" />
            <div
              class="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md sm:left-7 sm:top-7">
              <span class="size-1.5 rounded-full bg-white" aria-hidden="true" />
              Editor’s pick
            </div>
            <div class="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
              <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">Ghana · In focus</p>
              <p class="mt-1 text-4xl font-black leading-none tracking-tight sm:text-6xl">GHANA</p>
              <div
                class="mt-3 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">
                <span class="h-px w-8 bg-white/60" />
                Stories from every corner
              </div>
            </div>
            <span
              class="absolute right-5 top-5 text-xs font-semibold tracking-[0.18em] text-white/70 sm:right-7 sm:top-7">SW
              / 01</span>
          </div>
        </a>
        <div class="pt-5 sm:pt-6">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold uppercase tracking-[0.15em]">
            <span class="text-primary">Cover story</span>
            <span class="size-1 rounded-full bg-border/60" aria-hidden="true" />
            <span class="text-text/45">Ghana</span>
          </div>
          <a href="#latest" class="group/title">
            <h2
              class="mt-2 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-text transition group-hover/title:text-primary sm:text-3xl lg:text-[2.1rem]">
              A closer look at the people and ideas moving Ghana forward
            </h2>
          </a>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-text/65 sm:text-base">
            From community voices to national conversations, explore the stories behind the headlines and what they mean
            for the future.
          </p>
          <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-text/55">
            <span class="font-semibold text-text/75">StateWatch Desk</span>
            <span class="inline-flex items-center gap-1.5">
              <Clock3Icon class="size-3.5" aria-hidden="true" />
              6 min read
            </span>
          </div>
        </div>
      </article>

      <div class="flex min-w-0 flex-col gap-4">
        <div class="flex items-center justify-between border-b border-border/30 pb-3">
          <h2 class="text-xs font-bold uppercase tracking-[0.16em] text-text">More to explore</h2>
          <span class="text-[10px] font-semibold uppercase tracking-wider text-text/45">Top stories</span>
        </div>
        <article v-for="story in latestStories.slice(0, 2)" :key="story.title"
          class="group grid min-w-0 grid-cols-[96px_minmax(0,1fr)] gap-4 rounded-2xl border border-border/30 bg-background p-3 transition hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 sm:grid-cols-[120px_minmax(0,1fr)] lg:grid-cols-[104px_minmax(0,1fr)]">
          <a href="#latest" :class="story.artwork"
            class="relative flex aspect-square items-end overflow-hidden rounded-xl p-3" role="img"
            :aria-label="`Illustrated image placeholder for ${story.category} news`">
            <span class="absolute -right-5 -top-5 size-20 rounded-full border border-primary/20" />
            <span class="absolute -right-2 -top-2 size-12 rounded-full bg-primary/10" />
            <span class="relative text-lg font-black tracking-tight text-primary/80">{{ story.initials }}</span>
          </a>
          <div class="flex min-w-0 flex-col justify-center py-0.5">
            <p class="text-[9px] font-bold uppercase tracking-[0.15em] text-primary">{{ story.category }}</p>
            <a href="#latest">
              <h3
                class="mt-1.5 line-clamp-3 text-sm font-bold leading-snug text-text transition group-hover:text-primary sm:text-[15px]">
                {{ story.title }}
              </h3>
            </a>
            <p class="mt-2 inline-flex items-center gap-1.5 text-[10px] text-text/50">
              <Clock3Icon class="size-3" aria-hidden="true" />
              {{ story.time }}
            </p>
          </div>
        </article>

        <a href="#latest"
          class="group flex items-center justify-between rounded-2xl bg-primary/10 px-4 py-4 text-sm font-semibold text-primary transition hover:bg-primary/15">
          Explore all top stories
          <ArrowRightIcon class="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </section>

    <nav class="border-y border-border/30 py-4" aria-label="Browse news categories">
      <div class="flex items-center gap-3 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
        <span class="shrink-0 pr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-text/45">Explore</span>
        <a v-for="category in categories" :key="category" href="#latest"
          class="shrink-0 rounded-full border border-border/35 px-4 py-2 text-xs font-semibold text-text/70 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
          {{ category }}
        </a>
      </div>
    </nav>

    <LatestStoriesSection :stories="latestStories" :most-read="mostRead" />

    <section id="newsletter" class="grid gap-4 md:grid-cols-2" aria-label="More from StateWatch">
      <a href="#latest"
        class="group relative isolate flex min-h-52 overflow-hidden rounded-3xl bg-tertiary p-6 text-white sm:p-8">
        <span
          class="absolute -right-10 -top-12 -z-10 size-56 rounded-full border border-white/15 transition-transform duration-500 group-hover:scale-110" />
        <span class="absolute -right-3 -top-5 -z-10 size-40 rounded-full bg-white/10" />
        <span class="flex w-full flex-col justify-between gap-8">
          <span
            class="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em]">
            <PlayIcon class="size-3 fill-current" aria-hidden="true" />
            Watch &amp; listen
          </span>
          <span>
            <span class="block text-2xl font-bold tracking-tight sm:text-3xl">Beyond the headline.</span>
            <span class="mt-2 block max-w-sm text-xs leading-5 text-white/75">Video explainers, conversations and audio
              from the StateWatch newsroom.</span>
            <span class="mt-4 inline-flex items-center gap-2 text-xs font-semibold">
              Discover multimedia
              <ArrowRightIcon class="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </span>
        </span>
      </a>

      <div
        class="flex min-h-52 flex-col justify-between gap-6 rounded-3xl border border-primary/20 bg-primary/10 p-6 sm:p-8">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.17em] text-primary">The StateWatch briefing</p>
          <h2 class="mt-2 text-2xl font-bold leading-tight tracking-tight text-text">A clearer view of the day.</h2>
          <p class="mt-2 max-w-sm text-xs leading-5 text-text/65">
            A considered selection of stories and perspectives, delivered straight to your inbox.
          </p>
        </div>
        <a href="#newsletter"
          class="group inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-tertiary">
          Sign me up
          <ArrowRightIcon class="size-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </section>

    <NewsStoriesSection :stories="visibleNewsStories" :heading="searchQuery ? 'Search results' : undefined"
      :search-query="searchQuery" />

    <!-- Ad slot -->
    <div class="space-y-9 sm:space-y-12">
      <section class="hidden pt-6 md:block" aria-label="Advertisement">
        <div class="ad-slot h-55 w-full rounded-2xl">
          <div>
            <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
            <p class="mt-1 text-xs font-medium">Desktop / Tablet Leaderboard · 970 × 250</p>
          </div>
        </div>
      </section>

      <section class="pt-4 md:hidden" aria-label="Advertisement">
        <div class="ad-slot h-25 w-full rounded-2xl">
          <div>
            <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
            <p class="mt-1 text-xs font-medium">Mobile Banner · 320 × 100</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

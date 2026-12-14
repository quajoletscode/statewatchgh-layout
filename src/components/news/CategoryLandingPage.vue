<script setup lang="ts">
import { Clock3Icon } from '@lucide/vue'
import LatestStoriesSection from './LatestStoriesSection.vue'
import NewsStoriesSection from './NewsStoriesSection.vue'
import type { NewsStory } from '../../types/news'

interface StoryDraft {
    title: string
    summary: string
}

const props = defineProps<{
    category: string
    description: string
    initials: string
    featured: StoryDraft
    latest: StoryDraft[]
    stories: StoryDraft[]
    mostRead: string[]
    topics: string[]
}>()

const today = new Intl.DateTimeFormat('en-GH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
}).format(new Date())

const storyVariants = [
    { time: '12 min ago', artwork: 'bg-primary/15' },
    { time: '38 min ago', artwork: 'bg-tertiary/20' },
    { time: '1 hr ago', artwork: 'bg-primary/10' },
    { time: 'Today', artwork: 'bg-primary/20' },
    { time: 'Yesterday', artwork: 'bg-tertiary/15' },
]

const toStory = (draft: StoryDraft, index: number): NewsStory => {
    const variant = storyVariants[index % storyVariants.length]

    if (!variant) throw new Error('Category story variants must not be empty.')

    return {
        ...draft,
        category: props.category,
        time: variant.time,
        initials: props.initials,
        artwork: variant.artwork,
    }
}

const featuredStory = toStory(props.featured, 0)
const latestStories = props.latest.map((story, index) => toStory(story, index + 1))
const newsStories = props.stories.map((story, index) =>
    toStory(story, index + props.latest.length + 1),
)
</script>

<template>
    <div class="space-y-9 sm:space-y-12">
        <section
            class="flex flex-col justify-between gap-4 border-b border-border/30 pb-6 pt-7 sm:flex-row sm:items-end sm:pt-9"
        >
            <div>
                <p
                    class="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-xs"
                >
                    <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {{ category }} · Sample coverage
                </p>
                <h1
                    class="text-3xl font-bold leading-[1.08] tracking-tight text-text sm:text-4xl lg:text-5xl"
                >
                    {{ category }} <span class="text-primary">in focus.</span>
                </h1>
                <p class="mt-3 max-w-2xl text-sm leading-6 text-text/65 sm:text-base">
                    {{ description }}
                </p>
            </div>
            <p class="shrink-0 text-xs font-medium text-text/55 sm:pb-1">{{ today }}</p>
        </section>

        <section
            class="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-8"
            :aria-label="`${category} featured story`"
        >
            <div
                :class="featuredStory.artwork"
                class="relative isolate aspect-[16/10] overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary to-tertiary text-white shadow-lg shadow-primary/15"
                role="img"
                :aria-label="`Illustrated placeholder artwork for the featured ${category} story`"
            >
                <span
                    class="absolute -right-14 -top-20 size-64 rounded-full border border-white/15 sm:size-80"
                    aria-hidden="true"
                />
                <span
                    class="absolute -right-5 -top-12 size-48 rounded-full border border-white/15 sm:size-64"
                    aria-hidden="true"
                />
                <span
                    class="absolute -bottom-24 left-[25%] size-64 rounded-full bg-white/10 blur-2xl sm:size-80"
                    aria-hidden="true"
                />
                <span
                    class="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-white/5"
                    aria-hidden="true"
                />
                <span
                    class="absolute left-5 top-5 rounded-full border border-white/25 bg-black/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md sm:left-7 sm:top-7"
                >
                    Section spotlight
                </span>
                <span
                    class="absolute bottom-5 left-5 text-4xl font-black tracking-tight text-white/85 sm:bottom-7 sm:left-7 sm:text-6xl"
                >
                    {{ initials }}
                </span>
                <span
                    class="absolute bottom-6 right-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70 sm:bottom-8 sm:right-7"
                >
                    StateWatch · Sample
                </span>
            </div>

            <article class="min-w-0">
                <div
                    class="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold uppercase tracking-[0.15em]"
                >
                    <span class="text-primary">Featured story</span>
                    <span class="size-1 rounded-full bg-border/60" aria-hidden="true" />
                    <span class="text-text/45">{{ category }}</span>
                </div>
                <h2
                    class="mt-3 text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl"
                >
                    {{ featuredStory.title }}
                </h2>
                <p class="mt-3 text-sm leading-6 text-text/65 sm:text-base">
                    {{ featuredStory.summary }}
                </p>
                <p class="mt-4 inline-flex items-center gap-2 text-xs text-text/55">
                    <Clock3Icon class="size-3.5" aria-hidden="true" />
                    Sample story · 6 min read
                </p>
            </article>
        </section>

        <nav class="border-y border-border/30 py-4" :aria-label="`${category} topics`">
            <div
                class="flex items-center gap-3 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
                <span
                    class="shrink-0 pr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-text/45"
                    >Explore</span
                >
                <span
                    v-for="topic in topics"
                    :key="topic"
                    class="shrink-0 rounded-full border border-border/35 px-4 py-2 text-xs font-semibold text-text/70"
                >
                    {{ topic }}
                </span>
            </div>
        </nav>

        <section class="space-y-4 sm:space-y-6" aria-label="Advertisement">
            <div class="ad-slot hidden h-35 w-full rounded-2xl md:flex">
                <div>
                    <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
                    <p class="mt-1 text-xs font-medium">Desktop / Tablet Leaderboard · 970 × 250</p>
                </div>
            </div>
            <div class="ad-slot h-25 w-full rounded-2xl md:hidden">
                <div>
                    <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
                    <p class="mt-1 text-xs font-medium">Mobile Banner · 320 × 100</p>
                </div>
            </div>
        </section>

        <LatestStoriesSection :stories="latestStories" :most-read="mostRead" />

        <NewsStoriesSection :stories="newsStories" :heading="`${category} stories`" />
    </div>
</template>

<script setup lang="ts">
      import { MoonIcon, SearchIcon, SunIcon } from '@lucide/vue';
      import { nextTick, ref } from 'vue';
      import { useRoute, useRouter } from 'vue-router';
      import { useTheme } from '../../composables/useTheme';
      import MobileHeader from './MobileHeader.vue';
      import MoreMenu from './MoreMenu.vue';
      import SearchModal from './SearchModal.vue';

      const { theme, toggleTheme } = useTheme();
      const route = useRoute();
      const router = useRouter();
      const isSearchOpen = ref(false);

      const searchStories = async (query: string) => {
            await router.push({ path: '/', query: { q: query } });
            await nextTick();
            document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
      };

      const navLinks = [
            { name: 'Home', href: '/' },
            { name: 'Ghana', href: '/ghana' }, //same as home for now, 
            { name: 'Africa', href: '/africa' },
            // { name: 'Diaspora', href: '/diaspora' },
            { name: 'World', href: '/world' },
            { name: 'Business', href: '/business' },
            { name: 'Youth & Society', href: '/youth-society', more: true }, // more section on desktop, but not on mobile
            { name: 'Entertainment & Culture', href: '/entertainment-culture' },
            { name: 'Sports', href: '/sports' },
            { name: 'Featured', href: '/featured' },
            { name: 'StateWatch Live', href: '/live', live: true },
            { name: 'Special Reports', href: '/special-reports', more: true }, // more section on desktop, but not on mobile
            { name: 'Opinion', href: '/opinion', more: true }, // more section on desktop, but not on mobile
            { name: 'Fact Check', href: '/fact-check', more: true }, // more section on desktop, but not on mobile
            { name: 'Health', href: '/health' },
            { name: 'Education', href: '/education' },
            { name: 'Science & Technology', href: '/science-technology' },
            { name: 'Environment', href: '/environment', more: true }, // more section on desktop, but not on mobile
            { name: 'Lifestyle', href: '/lifestyle', more: true }, // more section on desktop, but not on mobile
            { name: 'Travel', href: '/travel', more: true }, // more section on desktop, but not on mobile
      ];
      const primaryNavLinks = navLinks.filter((link) => !link.more);
      const moreNavLinks = navLinks.filter((link) => link.more);
</script>

<template>
      <div class="hidden border-b border-white/10 bg-tertiary text-white sm:block">
            <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">
                  <div class="flex items-center gap-2.5">
                        <span class="font-semibold tracking-wide">StateWatch GH</span>
                        <span class="text-white/40" aria-hidden="true">|</span>
                        <span class="text-white/75">Ghana &amp; Beyond</span>
                  </div>
                  <div class="flex items-center gap-5">
                        <a href="#about" class="text-white/75 hover:text-white">About Us</a>
                        <a href="#contact" class="text-white/75 hover:text-white">Contact</a>
                        <a href="#advertise" class="font-semibold text-white hover:text-white/80">
                              Advertise With Us
                        </a>
                  </div>
            </div>
      </div>

      <header class="header">
            <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 lg:py-4">
                  <router-link to="/" class="group flex min-w-0 shrink items-center gap-3" aria-label="StateWatch GH home">
                        <span
                          class="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary ring-4 ring-primary/10 transition group-hover:ring-primary/20 sm:size-12">
                              <img src="/state-watch-gh.png" alt="" class="size-full object-cover" />
                        </span>
                        <span class="min-w-0 leading-none">
                              <span class="block truncate text-base font-bold tracking-tight text-text sm:text-lg">
                                    StateWatch GH
                              </span>
                              <span class="mt-1.5 block truncate text-sm text-text/60 sm:text-xs">
                                    The News That Never Sleeps
                              </span>
                        </span>
                  </router-link>

                  <div class="flex shrink-0 items-center gap-2 sm:gap-3">
                        <button type="button"
                          class="relative flex h-10 w-17 items-center justify-between rounded-full border border-border/30 bg-background px-2.5 text-primary shadow-sm transition hover:border-primary/40 focus-visible:outline-offset-4"
                          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
                          :aria-pressed="theme === 'dark'"
                          :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
                          @click="toggleTheme">
                              <SunIcon class="relative z-10 size-4" aria-hidden="true" />
                              <MoonIcon class="relative z-10 size-4" aria-hidden="true" />
                              <span
                                class="absolute left-1 top-1 size-8 rounded-full bg-primary/10 transition-transform duration-300"
                                :class="theme === 'dark' ? 'translate-x-7' : 'translate-x-0'" aria-hidden="true" />
                        </button>

                        <div class="hidden items-center gap-2 sm:flex">
                              <button type="button" aria-label="Search StateWatch GH" title="Search StateWatch GH"
                                @click="isSearchOpen = true"
                                class="flex size-10 items-center justify-center rounded-full border border-border/30 bg-background text-text transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
                                    <SearchIcon class="size-4.5" aria-hidden="true" />
                              </button>
                              <a href="#newsletter"
                                class="rounded-full bg-tertiary px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-primary">
                                    Subscribe
                              </a>
                        </div>

                        <MobileHeader :links="navLinks" @search="isSearchOpen = true" />
                  </div>
            </div>

            <nav class="mx-auto hidden max-w-7xl px-4 pb-3 md:block" aria-label="Main navigation">
                  <div class="flex items-center rounded-2xl bg-primary px-2 shadow-md shadow-primary/10">
                        <div class="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
                              <div class="flex w-max items-stretch py-1.5">
                                    <router-link v-for="link in primaryNavLinks" :key="link.href" :to="link.href" class="nav-link"
                                      :aria-current="route.path === link.href ? 'page' : undefined">
                                          <span v-if="link.live" class="live-indicator" aria-hidden="true" />
                                          {{ link.name }}
                                    </router-link>
                              </div>
                        </div>
                        <MoreMenu :links="moreNavLinks" />
                  </div>
            </nav>
      </header>
      <SearchModal v-model="isSearchOpen" @search="searchStories" />
</template>

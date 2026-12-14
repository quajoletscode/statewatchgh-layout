<script setup lang="ts">
  import { ArrowRightIcon } from '@lucide/vue';
  import FacebookIcon from '../icons/FacebookIcon.vue';
  import InstagramIcon from '../icons/InstagramIcon.vue';
  import LinkedInIcon from '../icons/LinkedInIcon.vue';
  import TiktokIcon from '../icons/TiktokIcon.vue';
  import WhatsAppIcon from '../icons/WhatsAppIcon.vue';
  import XTwitterIcon from '../icons/XTwitterIcon.vue';
  import YouTubeIcon from '../icons/YouTubeIcon.vue';

  const currentYear = new Date().getFullYear();

  const coverageLinks = [
    { name: 'Ghana', href: '/ghana' },
    { name: 'Africa', href: '/africa' },
    { name: 'World', href: '/world' },
    { name: 'Business', href: '/business' },
    { name: 'Culture & Society', href: '/youth-society' },
  ];

  const newsroomLinks = [
    { name: 'About StateWatch', href: '/about' },
    { name: 'Special Reports', href: '/special-reports' },
    { name: 'Contact', href: '/#contact' },
    { name: 'Advertise', href: '/#advertise' },
  ];

  const socialNetworks = [
    { name: 'Facebook', icon: FacebookIcon, link: 'https://www.facebook.com/StateWatchGH' },
    { name: 'X', icon: XTwitterIcon, link: 'https://x.com/StateWatchGH' },
    { name: 'TikTok', icon: TiktokIcon, link: 'https://www.tiktok.com/@statewatchgh' },
    { name: 'Instagram', icon: InstagramIcon, link: 'https://www.instagram.com/statewatchgh' },
    { name: 'LinkedIn', icon: LinkedInIcon, link: 'https://www.linkedin.com/in/statewatch-gh-534868455' },
    { name: 'YouTube', icon: YouTubeIcon, link: 'https://youtube.com/@statewatchgh?si=fGZFt5SxN6rD9vD5' },
    { name: 'WhatsApp', icon: WhatsAppIcon, link: 'https://wa.me/@statewatchgh' },
  ];
</script>

<template>
  <footer class="relative isolate overflow-hidden bg-tertiary text-white">
    <div class="absolute inset-x-0 top-0 h-1 bg-primary" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-36 -top-44 -z-10 size-120 rounded-full border border-white/10"
      aria-hidden="true" />
    <div class="pointer-events-none absolute -right-20 -top-28 -z-10 size-88 rounded-full border border-white/10"
      aria-hidden="true" />

    <div class="mx-auto max-w-7xl px-4 pb-7 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      <div
        class="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(480px,0.7fr)] lg:items-center lg:gap-16 lg:pb-12">
        <div>
          <a href="/" class="inline-flex items-center gap-3" aria-label="StateWatch GH home">
            <span
              class="flex size-12 items-center justify-center overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
              <img src="/state-watch-gh.png" alt="" class="size-full object-cover" />
            </span>
            <span>
              <span class="block text-lg font-bold tracking-tight">StateWatch GH</span>
              <span class="mt-1 block text-xs text-white/65">The News That Never Sleeps</span>
            </span>
          </a>
          <p class="mt-5 max-w-lg text-sm leading-6 text-white/70">
            Independent journalism, thoughtful reporting and fresh perspectives from Ghana and beyond.
          </p>
        </div>

        <div
          class="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-6">
          <div class="max-w-sm">
            <p class="text-[10px] font-bold uppercase tracking-[0.17em] text-white/60">Stay in the know</p>
            <h2 class="mt-1.5 text-lg font-bold tracking-tight">Make sense of the day.</h2>
            <p class="mt-1.5 text-xs leading-5 text-white/65">Get the StateWatch briefing and our most important
              stories.</p>
          </div>
          <a href="/#newsletter"
            class="group mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-semibold text-white transition hover:bg-white hover:text-tertiary sm:mt-0">
            Explore the briefing
            <ArrowRightIcon class="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-8 py-9 sm:grid-cols-3 sm:gap-10 lg:py-10">
        <div>
          <h2 class="text-[10px] font-bold uppercase tracking-[0.17em] ">Coverage</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="link in coverageLinks" :key="link.href">
              <a :href="link.href" class="text-sm text-white/75 transition hover:text-white">{{ link.name }}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="text-[10px] font-bold uppercase tracking-[0.17em] ">StateWatch</h2>
          <ul class="mt-4 space-y-3">
            <li v-for="link in newsroomLinks" :key="link.name">
              <a :href="link.href" class="text-sm text-white/75 transition hover:text-white">{{ link.name }}</a>
            </li>
          </ul>
        </div>

        <div class="col-span-2 border-t border-white/15 pt-6 sm:col-span-1 sm:border-0 sm:pt-0 space-y-4">
          <div>
            <h2 class="text-[10px] font-bold uppercase tracking-[0.17em] ">Our promise</h2>
            <p class="mt-2 max-w-xs text-sm leading-6 text-white/75">
              Clear context. Curious minds. Stories that bring us closer to what matters.
            </p>
          </div>

          <div>
            <h2 class="text-[10px] font-bold uppercase tracking-[0.17em]">Social media</h2>
            <ul class="mt-4 flex flex-wrap gap-2" aria-label="Social media">
              <li v-for="social in socialNetworks" :key="social.name">
                <router-link :to="social.link" target="_blank" rel="noopener noreferrer"
                  class="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-primary/40 hover:bg-primary/20 hover:text-white"
                  role="img"
                  :aria-label="social.name"
                >
                  <component :is="social.icon" aria-hidden="true" />
                </router-link>
              </li>
            </ul>
          </div>
        </div>

      </div>

      <div
        class="flex flex-col gap-2 border-t border-white/15 pt-5 text-[11px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ currentYear }} StateWatch GH. All rights reserved.

        </p>
        <p>
          Beyond Headlines • Beyond Borders
        </p>
      </div>
    </div>
  </footer>
</template>

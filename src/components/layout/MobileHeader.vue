<script lang="ts" setup>
  import { AlignRightIcon, SearchIcon, XIcon } from '@lucide/vue';
  import { onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue';
  import { useRoute } from 'vue-router';

  interface NavLink {
    name: string;
    href: string;
    live?: boolean;
  }

  defineProps<{
    links: NavLink[];
  }>();

  const emit = defineEmits<{
    search: [];
  }>();

  const route = useRoute();
  const isMobileMenuOpen = ref(false);
  const menuPanel = ref<HTMLElement | null>(null);
  const menuButton = ref<HTMLButtonElement | null>(null);
  const searchRequested = ref(false);

  const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
  };

  const openSearch = () => {
    searchRequested.value = true;
    closeMobileMenu();
  };

  const afterMenuLeave = () => {
    if (!searchRequested.value) return;

    searchRequested.value = false;
    emit('search');
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') closeMobileMenu();
  };

  watch(isMobileMenuOpen, async (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) {
      await nextTick();
      menuPanel.value?.querySelector<HTMLAnchorElement>('a')?.focus();
    } else {
      menuButton.value?.focus();
    }
  });

  onMounted(() => window.addEventListener('keydown', handleKeydown));
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', handleKeydown);
    document.body.style.overflow = '';
  });
</script>

<template>
  <div class="md:hidden">
    <button ref="menuButton" type="button" @click="isMobileMenuOpen = true"
      class="flex size-11 items-center justify-center rounded-xl border border-border/30 bg-background text-primary shadow-sm transition hover:bg-primary/10 focus-visible:outline-offset-4"
      :aria-label="isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
      :aria-expanded="isMobileMenuOpen" aria-controls="mobile-navigation">
      <AlignRightIcon class="size-5" aria-hidden="true" />
    </button>

    <Teleport to="body">
      <Transition enter-active-class="transition-opacity duration-250 ease-out" enter-from-class="opacity-0"
        enter-to-class="opacity-100" leave-active-class="transition-opacity duration-200 ease-in"
        leave-from-class="opacity-100" leave-to-class="opacity-0">
        <div v-if="isMobileMenuOpen" class="fixed inset-0 z-100 bg-black/55 backdrop-blur-sm md:hidden"
          aria-hidden="true" @click="closeMobileMenu" />
      </Transition>

      <Transition enter-active-class="transition-transform duration-300 ease-out" enter-from-class="translate-x-full"
        enter-to-class="translate-x-0" leave-active-class="transition-transform duration-200 ease-in"
        leave-from-class="translate-x-0" leave-to-class="translate-x-full" @after-leave="afterMenuLeave">
        <aside v-if="isMobileMenuOpen" id="mobile-navigation" ref="menuPanel"
          class="fixed inset-y-0 right-0 z-101 flex w-full max-w-md flex-col overflow-y-auto bg-background text-text shadow-2xl md:hidden"
          role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div class="flex items-center justify-between bg-primary px-6 py-5 text-white">
            <router-link to="/" class="group leading-tight" aria-label="StateWatch GH home" @click="closeMobileMenu">
              <span class="block text-lg font-bold tracking-tight">StateWatch GH</span>
              <span class="mt-1 block text-xs text-white/75">The News That Never Sleeps</span>
            </router-link>
            <button type="button" @click="closeMobileMenu"
              class="flex size-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white focus-visible:outline-white"
              aria-label="Close navigation menu">
              <XIcon class="size-5" aria-hidden="true" />
            </button>
          </div>

          <div class="flex-1 overflow-y-auto px-5 pb-6 pt-5">
            <div class="mb-3 flex items-center justify-between px-3">
              <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Explore</p>
              <button
                type="button"
                class="flex size-9 items-center justify-center rounded-full border border-border/35 text-text/70 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                aria-label="Search StateWatch GH"
                title="Search StateWatch GH"
                @click="openSearch"
              >
                <SearchIcon class="size-4" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile main navigation" class="space-y-1">
              <router-link v-for="link in links" :key="link.href" :to="link.href" class="mobile-link"
                :class="{ 'mobile-link-active': route.path === link.href }"
                :aria-current="route.path === link.href ? 'page' : undefined" @click="closeMobileMenu">
                <span class="flex min-w-0 items-center gap-3">
                  <!-- <span class="w-6 shrink-0 text-[10px] font-semibold tabular-nums text-text/45"
                    :class="{ 'text-primary': route.path === link.href }">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span> -->
                  <span class="truncate">{{ link.name }}</span>
                </span>
                <span v-if="link.live"
                  class="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  <span class="size-1.5 rounded-full bg-red-500" aria-hidden="true" />
                  Live
                </span>
              </router-link>
            </nav>

            <div class="mt-7 border-t border-border/30 pt-5">
              <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-text/50">
                StateWatch
              </p>
              <div class="grid grid-cols-2 gap-2">
                <a href="#about" class="mobile-utility-link" @click="closeMobileMenu">About Us</a>
                <a href="#advertise" class="mobile-utility-link" @click="closeMobileMenu">Advertise</a>
                <a href="#contact" class="mobile-utility-link" @click="closeMobileMenu">Contact Us</a>
              </div>
              <a href="#newsletter"
                class="mt-3 flex w-full items-center justify-center rounded-xl bg-tertiary px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary"
                @click="closeMobileMenu">
                Subscribe to our newsletter
              </a>
            </div>
          </div>
        </aside>
      </Transition>
    </Teleport>
  </div>
</template>

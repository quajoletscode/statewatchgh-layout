<script setup lang="ts">
  import { ArrowRightIcon, SearchIcon, XIcon } from '@lucide/vue';
  import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

  const isOpen = defineModel<boolean>({ required: true });
  const emit = defineEmits<{
    search: [query: string];
  }>();

  const searchInput = ref<HTMLInputElement | null>(null);
  const dialog = ref<HTMLElement | null>(null);
  const searchQuery = ref('');
  let previouslyFocusedElement: HTMLElement | null = null;
  let previousBodyOverflow = '';

  const popularTopics = ['Ghana', 'Business', 'Africa', 'Culture'];

  const close = () => {
    isOpen.value = false;
  };

  const submitSearch = () => {
    const query = searchQuery.value.trim();
    if (!query) {
      searchInput.value?.focus();
      return;
    }

    emit('search', query);
    close();
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      close();
      return;
    }

    if (event.key !== 'Tab' || !dialog.value) return;

    const focusableElements = dialog.value.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled])',
    );
    const firstElement = focusableElements.item(0);
    const lastElement = focusableElements.item(focusableElements.length - 1);

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  watch(isOpen, async (open) => {
    if (open) {
      previouslyFocusedElement = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeydown);
      await nextTick();
      searchInput.value?.focus();
      return;
    }

    document.body.style.overflow = previousBodyOverflow;
    window.removeEventListener('keydown', handleKeydown);
    await nextTick();
    previouslyFocusedElement?.focus();
  });

  onBeforeUnmount(() => {
    document.body.style.overflow = previousBodyOverflow;
    window.removeEventListener('keydown', handleKeydown);
  });
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition-opacity duration-200 ease-out" enter-from-class="opacity-0"
      enter-to-class="opacity-100" leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="isOpen"
        class="fixed inset-0 z-120 flex items-start justify-center overflow-y-auto bg-black/55 px-4 pb-8 pt-[12vh] backdrop-blur-sm sm:pt-[16vh]"
        @click.self="close">
        <section ref="dialog"
          class="w-full max-w-2xl overflow-hidden rounded-3xl border border-border/30 bg-background text-text shadow-2xl"
          role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
          <div class="flex items-center justify-between border-b border-border/30 px-5 py-4 sm:px-7">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">StateWatch GH</p>
              <h2 id="search-modal-title" class="mt-1 text-lg font-bold tracking-tight sm:text-xl">
                Find a story
              </h2>
            </div>
            <button type="button"
              class="flex size-10 items-center justify-center rounded-full text-text/55 transition hover:bg-primary/10 hover:text-primary"
              aria-label="Close search" @click="close">
              <XIcon class="size-5" aria-hidden="true" />
            </button>
          </div>

          <form class="p-5 sm:p-7" role="search" @submit.prevent="submitSearch">
            <label for="site-search" class="sr-only">Search StateWatch stories</label>
            <div
              class="flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-2 pl-4 transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
              <SearchIcon class="size-5 shrink-0 text-primary" aria-hidden="true" />
              <input id="site-search" ref="searchInput" v-model="searchQuery" type="search" name="q" autocomplete="off"
                placeholder="Search stories, topics and more"
                class="min-w-0 flex-1 bg-transparent py-2 text-sm text-text outline-none placeholder:text-text/40" />
              <button type="submit"
                class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-tertiary">
                Search
                <ArrowRightIcon class="size-3.5" aria-hidden="true" />
              </button>
            </div>

            <div class="mt-6">
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-text/45">Popular topics</p>
              <div class="mt-3 flex flex-wrap gap-2">
                <button v-for="topic in popularTopics" :key="topic" type="button"
                  class="rounded-full border border-border/35 px-3.5 py-2 text-xs font-medium text-text/70 transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  @click="searchQuery = topic; searchInput?.focus()">
                  {{ topic }}
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
    import { ChevronDownIcon } from '@lucide/vue'
    import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
    import { useRoute } from 'vue-router'

    interface NavLink {
        name: string
        href: string
    }

    defineProps<{
        links: NavLink[]
    }>()

    const route = useRoute()
    const isOpen = ref(false)
    const menuRoot = ref<HTMLElement | null>(null)
    const menuButton = ref<HTMLButtonElement | null>(null)
    const menuPanel = ref<HTMLElement | null>(null)

    const toggleMenu = async () => {
        isOpen.value = !isOpen.value

        if (isOpen.value) {
            await nextTick()
            menuPanel.value?.querySelector<HTMLAnchorElement>('a')?.focus()
        }
    }

    const closeMenu = () => {
        isOpen.value = false
    }

    const handlePointerDown = (event: PointerEvent) => {
        const target = event.target
        if (!(target instanceof Node) || !menuRoot.value?.contains(target)) closeMenu()
    }

    const handleKeydown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && isOpen.value) {
            closeMenu()
            menuButton.value?.focus()
        }
    }

    watch(() => route.path, closeMenu)

    onMounted(() => {
        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeydown)
    })

    onBeforeUnmount(() => {
        document.removeEventListener('pointerdown', handlePointerDown)
        document.removeEventListener('keydown', handleKeydown)
    })
</script>

<template>
    <div ref="menuRoot" class="relative flex shrink-0 items-center">
        <button ref="menuButton" type="button" class="nav-link" aria-controls="more-navigation" :aria-expanded="isOpen"
          @click="toggleMenu">
            More
            <ChevronDownIcon class="size-4 transition-transform duration-200" :class="{ 'rotate-180': isOpen }"
              aria-hidden="true" />
        </button>

        <div v-if="isOpen" id="more-navigation" ref="menuPanel"
          class="absolute right-0 top-full z-50 mt-2 grid w-80 grid-cols-2 gap-1 rounded-xl border border-border/40 bg-background p-2 text-text shadow-xl shadow-primary/10"
          role="group" aria-label="More navigation links">
            <router-link v-for="link in links" :key="link.href" :to="link.href"
              class="rounded-lg px-3 py-2.5 text-sm font-medium text-text/80 transition hover:bg-primary/10 hover:text-primary focus-visible:bg-primary/10 focus-visible:text-primary"
              :aria-current="route.path === link.href ? 'page' : undefined" @click="closeMenu">
                {{ link.name }}
            </router-link>
        </div>
    </div>
</template>

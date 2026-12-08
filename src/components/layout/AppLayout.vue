<script lang="ts" setup>

</script>

<template>
      <div>
            <slot name="header" />
            <div
              class="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 lg:px-8">
                  <main class="min-w-0">
                        <slot />
                  </main>

                  <aside class="mt-4 hidden lg:block">
                        <div class="sticky top-44 z-2">
                              <div class="ad-slot h-150 w-full rounded-sm">
                                    <div>
                                          <p class="text-[9px] font-bold uppercase tracking-[2px]">Advertisement</p>
                                          <p class="mt-1 text-xs font-medium">Desktop / Tablet Skyscraper</p>
                                    </div>      
                              </div>
                        </div>
                  </aside>
            </div>
            <slot name="footer" />
      </div>
</template>

<style scoped>

</style>
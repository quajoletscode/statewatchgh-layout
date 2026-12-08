<script setup lang="ts">
  import { RouterView } from 'vue-router';
  import Header from './components/layout/Header.vue';
  import { useTheme } from './composables/useTheme';
  import AppLayout from './components/layout/AppLayout.vue';
  import SiteFooter from './components/layout/SiteFooter.vue';

  useTheme();
</script>

<template>
  <AppLayout>
    <template #header>
      <Header />
    </template>
    <template #default>
      <RouterView />
    </template>
    <template #footer>
      <SiteFooter />
    </template>
  </AppLayout>
</template>

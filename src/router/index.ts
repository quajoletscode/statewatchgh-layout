import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/ghana',
      name: 'ghana',
      component: () => import('../views/HomeView.vue')
    }, 
    {
      path: '/africa',
      name: 'africa',
      component: () => import('../views/AfricaView.vue')
    },
    {
      path: '/business',
      name: 'business',
      component: () => import('../views/BusinessView.vue')
    },
    {
      path: '/entertainment-culture',
      name: 'entertainment-culture',
      component: () => import('../views/EntertainmentView.vue')
    },
    {
      path: '/sports',
      name: 'sports',
      component: () => import('../views/SportsView.vue')
    },
    {
      path: '/world',
      name: 'world',
      component: () => import('../views/WorldView.vue')
    },
  ],
})

export default router

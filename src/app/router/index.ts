import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{ name: 'home', path: '/', component: () => import('@/pages/home-page/HomePage.vue') }],
})

export default router

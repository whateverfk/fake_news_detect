import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Trang Chủ — FakeShield' },
  },
  {
    path: '/analyze',
    name: 'analyze',
    // Lazy load để code-split
    component: () => import('@/views/AnalyzeView.vue'),
    meta: { title: 'Phân Tích Tin Tức — FakeShield' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// Cập nhật <title> theo route
router.afterEach((to) => {
  document.title = to.meta.title || 'FakeShield'
})

export default router

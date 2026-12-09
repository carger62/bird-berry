import GalleryPage from '@/pages/GalleryPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import StreamPage from '@/pages/StreamPage.vue'
import SystemPage from '@/pages/SystemPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Stream',
      component: StreamPage,
    },
    {
      path: '/gallery',
      name: 'Gallery',
      component: GalleryPage,
    },
    {
      path: '/system',
      name: 'System',
      component: SystemPage,
    },
    {
      path: '/404',
      name: 'NotFound',
      component: NotFoundPage,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
    },
  ],
})

export default router

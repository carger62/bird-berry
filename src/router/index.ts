import AboutPage from '@/pages/AboutPage.vue'
import GalleryPage from '@/pages/GalleryPage.vue'
import ImprintPage from '@/pages/ImprintPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'
import PrivacyPage from '@/pages/PrivacyPage.vue'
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
      path: '/about',
      name: 'About',
      component: AboutPage,
    },
    {
      path: '/privacy',
      name: 'About',
      component: PrivacyPage,
    },
    {
      path: '/imprint',
      name: 'Imprint',
      component: ImprintPage,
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

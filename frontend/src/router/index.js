import { createRouter, createWebHistory } from 'vue-router'
import CatalogView from '../views/CatalogView.vue'
import DetailView from '../views/DetailView.vue'

const routes = [
  {
    path: '/',
    name: 'catalog',
    component: CatalogView
  },
  {
    path: '/product/:id',
    name: 'detail',
    component: DetailView,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory('/store/'),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Detail view: scroll to top instantly, no animation
    if (to.name === 'detail') {
      return { top: 0, behavior: 'instant' }
    }

    // Catalog view from detail: restore saved scroll position instantly
    // from sessionStorage, no scroll animation
    if (to.name === 'catalog' && from.name === 'detail') {
      const saved = sessionStorage.getItem('catalog-scroll-y')
      if (saved) {
        const y = parseInt(saved, 10)
        if (y > 0) {
          sessionStorage.removeItem('catalog-scroll-y')
          return { top: y, behavior: 'instant' }
        }
      }
    }

    // Default: scroll to top instantly
    return { top: 0, behavior: 'instant' }
  },
})

export default router
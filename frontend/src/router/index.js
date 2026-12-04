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
  routes
})

export default router
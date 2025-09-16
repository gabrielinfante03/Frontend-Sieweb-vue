import { createRouter, createWebHistory } from 'vue-router'
import EstadoView from '@/components/EstadoView.vue'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'home', component: HomeView},
    {path: '/estados', name: 'estados', component: EstadoView}
  ],
})

export default router

import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import LayoutView from '../views/LayoutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView
    },
    {
      path: '/dashboard',
      component: LayoutView,
      children: [
        {
          path: 'beranda',
          name: 'beranda',
          component: () => import('../views/dashboard/BerandaView.vue')
        },
        {
          path: 'semua-task',
          name: 'semua-task',
          component: () => import('../views/dashboard/SemuaTaskView.vue')
        },
        {
          path: 'penting',
          name: 'penting',
          component: () => import('../views/dashboard/PentingView.vue')
        },
        {
          path: 'selesai',
          name: 'selesai',
          component: () => import('../views/dashboard/SelesaiView.vue')
        }
      ]
    }
  ]
})

export default router

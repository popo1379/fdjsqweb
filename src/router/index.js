import { createRouter, createWebHistory } from 'vue-router'
import { setSEOByPath } from '@/composables/useSEO'

const routes = [
  {
    path: '/',
    name: 'Home',
    redirect: '/mortgage'
  },
  {
    path: '/mortgage',
    name: 'Mortgage',
    component: () => import('@/views/Mortgage/index.vue')
  },
  {
    path: '/mortgage/detail',
    name: 'MortgageDetail',
    component: () => import('@/views/Mortgage/Detail.vue')
  },
  {
    path: '/early-repayment',
    name: 'EarlyRepayment',
    component: () => import('@/views/EarlyRepayment/index.vue')
  },
  {
    path: '/house-tax',
    name: 'HouseTax',
    component: () => import('@/views/HouseTax/Index.vue')
  },
  {
    path: '/policy',
    name: 'Policy',
    component: () => import('@/views/Policy/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 导航守卫：设置页面 SEO 信息
router.beforeEach((to, from, next) => {
  setSEOByPath(to.path)
  next()
})

export default router

import { createRouter, createWebHistory } from 'vue-router'
import VirusesView from "@/views/VirusesView.vue";
import ShopView from "@/views/ShopView.vue";

const routes = [
  {
    path: '/shop',
    name: 'shop',
    component: ShopView,
    children: [
      {
        path: 'home',
        name: 'shophome',
        alias: '/shop',
        components: {
          shopmain: () => import('@/views/ShopHome.vue')
        }
      },
      {
        path: 'login',
        name: 'shoplogin',
        components: {
          shopmain: () => import('@/views/ShopLoginView.vue')
        }
      },
      {
        path: 'buy',
        name: 'shopbuy',
        components: {
          shopmain: () => import('@/views/ShopBuy.vue')
        }
      },
      {
        path: 'pay/:orderId',
        name: 'shoppay',
        props: { shopmain: true },
        components: {
          shopmain: () => import('@/views/ShopPay.vue')
        }
      },
      {
        path: 'orders',
        name: 'shoporders',
        components: {
          shopmain: () => import('@/views/ShopOrders.vue')
        }
      }
    ]
  },
  {
    path: '/bank/account',
    name: 'bankaccount',
    // import dynamique du composant, plutôt qu'en début de fichier, comme la 1ère route.
    component: () => import('@/views/BankAccountView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router

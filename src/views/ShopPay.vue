<template>
  <div>
    <h2>Paiement de la commande</h2>

    <div v-if="!order">
      <p>Commande introuvable.</p>
    </div>

    <div v-else>
      <p><strong>Commande n° :</strong> {{ order._id }}</p>
      <p><strong>Statut :</strong> {{ order.status }}</p>
      <p><strong>Montant total à payer :</strong> {{ order.total }} €</p>

      <div v-if="order.status === 'waiting_payment'">
        <button @click="confirmPayment">Payer</button>
      </div>
      <div v-else>
        <p>Cette commande a déjà été payée.</p>
        <button @click="goToOrders">Voir mes commandes</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop.js'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()

const order = computed(() => {
  const orderId = route.params.orderId
  return shopStore.shopUser?.orders?.find(o => o._id === orderId) || null
})

async function confirmPayment() {
  if (!order.value) return
  const result = await shopStore.payOrder(order.value._id)
  if (result) {
    router.push('/shop/orders')
  }
}

function goToOrders() {
  router.push('/shop/orders')
}
</script>
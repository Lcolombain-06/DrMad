<template>
  <div>
    <h2>Mes commandes</h2>

    <p v-if="!orders || orders.length === 0">
      Vous n'avez encore passé aucune commande.
    </p>

    <div v-else>
      <div v-for="order in orders" :key="order._id" style="border: 1px solid #ccc; padding: 10px; margin-bottom: 10px;">
        <p><strong>Commande n° :</strong> {{ order._id }}</p>
        <p><strong>Total :</strong> {{ order.total }} €</p>
        <p><strong>Statut :</strong> {{ order.status }}</p>

        <button
            v-if="order.status === 'waiting_payment'"
            @click="goToPay(order._id)"
        >
          Payer cette commande
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '@/stores/shop.js'

const router = useRouter()
const shopStore = useShopStore()

const orders = computed(() => {
  return shopStore.shopUser?.orders || []
})

function goToPay(orderId) {
  router.push(`/shop/pay/${orderId}`)
}
</script>
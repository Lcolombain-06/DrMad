<template>
  <div>
    <h2>Votre panier</h2>

    <p v-if="formattedBasket.length === 0">
      Le panier est vide.
    </p>

    <div v-else>
      <CheckedList
          :data="formattedBasket"
          :fields="['name', 'priceText', 'amountText']"
          :item-check="false"
          :item-amount="false"
          :item-button="{ show: true, text: 'Supprimer' }"
          :list-button="{ show: true, text: 'Vider le panier' }"
          @item-button-clicked="removeItem($event)"
          @list-button-clicked="clearAll"
      />

      <p><strong>Total : {{ totalPrice }} €</strong></p>

      <button @click="buyBasket">Acheter</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CheckedList from '@/components/CheckedList.vue'
import { useShopStore } from '@/stores/shop.js'
import { useRouter } from 'vue-router'

const shopStore = useShopStore()
const router = useRouter()

// Transforme { item: id, amount } en objets lisibles pour CheckedList
const formattedBasket = computed(() => {
  return shopStore.basket.items.map(entry => {
    const virus = shopStore.viruses.find(v => v._id === entry.item)
    if (!virus) {
      return { name: 'Virus inconnu', priceText: '-', amountText: `x${entry.amount}`, subtotal: 0 }
    }
    return {
      name: virus.name,
      priceText: `${virus.price} €`,
      amountText: `x${entry.amount}`,
      subtotal: virus.price * entry.amount
    }
  })
})

const totalPrice = computed(() => {
  return formattedBasket.value.reduce((sum, item) => sum + item.subtotal, 0)
})

function removeItem(index) {
  shopStore.removeItemFromBasket(index)
}

function clearAll() {
  shopStore.clearBasket()
}

async function buyBasket() {
  console.log('1. clic sur Acheter, shopUser =', shopStore.shopUser)
  const order = await shopStore.createOrder(totalPrice.value)
  console.log('2. retour de createOrder =', order)
  if (order && order._id) {
    console.log('3. redirection vers /shop/pay/' + order._id)
    router.push(`/shop/pay/${order._id}`)
  }
}
</script>
import { ref } from 'vue'
import { defineStore } from 'pinia'

import ShopService from '@/services/shop.service'

export const useShopStore = defineStore('shop', () => {

  const viruses = ref([])
  const shopUser = ref(null)
  const basket = ref({ items: [] })

  async function shopLogin(data) {
    console.log('login');
    let response = await ShopService.shopLogin(data)
    if (response.error === 0) {
      shopUser.value = response.data
      await getBasket()
    }
    else {
      console.log(response.data)
    }
  }

  async function getAllViruses() {
    console.log('récupération des viruses');
    let response = await ShopService.getAllViruses()
    if (response.error === 0) {
      viruses.value = response.data
    }
    else {
      console.log(response.data)
    }
  }

  // récupération du panier de l'utilisateur connecté
  async function getBasket() {
    if (!shopUser.value) return
    let response = await ShopService.getBasket(shopUser.value._id)
    if (response.error === 0) {
      basket.value = response.data
    } else {
      console.log(response.data)
    }
  }

  async function addItemToBasket(virus, amount) {
    const existing = basket.value.items.find(entry => entry.item === virus._id)
    if (existing) {
      existing.amount += amount
    } else {
      basket.value.items.push({ item: virus._id, amount: amount })
    }
    if (shopUser.value) {
      await ShopService.updateBasket(shopUser.value._id, basket.value)
    }
  }

  async function removeItemFromBasket(index) {
    basket.value.items.splice(index, 1)
    if (shopUser.value) {
      await ShopService.updateBasket(shopUser.value._id, basket.value)
    }
  }

  async function clearBasket() {
    basket.value.items = []
    if (shopUser.value) {
      await ShopService.updateBasket(shopUser.value._id, basket.value)
    }
  }

  async function createOrder(total) {
  if (!shopUser.value) return null
  const orderData = {
    items: basket.value.items,
    total: total
  }
  let response = await ShopService.createOrder(shopUser.value._id, orderData)
  if (response.error === 0) {
    // On s'assure que shopUser.orders existe et on y ajoute la commande
    if (!shopUser.value.orders) shopUser.value.orders = []
    shopUser.value.orders.push(response.data)
    // On vide le panier local du store
    basket.value = { items: [] }
    return response.data
  } else {
    console.log(response.data)
    return null
  }
}

async function payOrder(orderId) {
    if (!shopUser.value) return null
    let response = await ShopService.payOrder(shopUser.value._id, orderId)
    if (response.error === 0) {
      // Met à jour le statut de la commande dans shopUser.orders
      const order = shopUser.value.orders?.find(o => o._id === orderId)
      if (order) {
        order.status = response.data.status
      }
      return response.data
    } else {
      console.log(response.data)
      return null
    }
  }

  return { 
    viruses, 
    shopUser, 
    basket, 
    shopLogin, 
    getAllViruses, 
    getBasket, 
    addItemToBasket, 
    removeItemFromBasket, 
    clearBasket,
    createOrder,
    payOrder
  }
})

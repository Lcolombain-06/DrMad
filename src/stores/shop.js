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

  return { 
    viruses, 
    shopUser, 
    basket, 
    shopLogin, 
    getAllViruses, 
    getBasket, 
    addItemToBasket, 
    removeItemFromBasket, 
    clearBasket 
  }
})

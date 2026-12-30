<template>
  <NavBar :titles="titles" @menu-clicked="goTo($event)"></NavBar>
  <h1>Welcome to DrMad app</h1>
  <router-view></router-view>
</template>

<script setup>
/* ***************************
  IMPORTS
 *************************** */
import NavBar from "@/components/NavBar.vue";
import {ref, onMounted} from "vue";
import {useShopStore} from "@/stores/shop.js";
import { useRouter } from 'vue-router'

/* ***************************
  STATE
 *************************** */
const router = useRouter()
const shopStore = useShopStore()
const titles = ref ([
  {text:'Shop Login', color: 'green'},
  {text:'Virus', color: 'blue'},
  {text:'Compte bancaire', color: 'red'},
  {text:'Mes commandes', color: 'orange' }
])

/* ***************************
  FUNCTIONS
 *************************** */
function goTo(index) {
  if (index === 0) {
    router.push('/shop/login')
  }
  else if (index === 1) {
    router.push('/shop/buy')
  }
  else if (index === 2) {
    router.push('/bank/account')
  }
  else if (index === 3) {
    router.push('/shop/orders')
  }
}

/* ***************************
  HOOKS
 *************************** */
// Dès que l'appli est lancée, on va chercher la liste des virus pour la stocker dans le store
onMounted(() => {
  shopStore.getAllViruses()
})
</script>

<style scoped></style>

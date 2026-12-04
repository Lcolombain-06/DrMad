<template>
  <div>
    <h1>Login</h1>

    <span>login</span><input v-model="login">
    <span>password</span><input v-model="password">
    <button @click="doLogin({login, password})">Login</button>
    <p v-if="shopStore.shopUser">{{shopStore.shopUser}}</p>

    <ErrorDialog
        title="Échec de connexion"
        :message="errorMsg"
        @close="errorMsg = ''"
    />
  </div>


</template>

<script setup>
/* ***************************
  IMPORTS
 *************************** */
import {ref} from "vue";
import {useShopStore} from "@/stores/shop.js";
import { useRouter } from 'vue-router';
import ErrorDialog from '@/components/ErrorDialog.vue'

/* ***************************
  STATE
 *************************** */
const login = ref('')
const password = ref('')
const shopStore = useShopStore()

const router = useRouter()
const errorMsg = ref('')

async function doLogin(loginData) {
  await shopStore.shopLogin(loginData)
  if (shopStore.shopUser) {
    router.push('/shop/buy')
  } else {
    errorMsg.value = 'Login ou mot de passe incorrect'
  }
}

</script>

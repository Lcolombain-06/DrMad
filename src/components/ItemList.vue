<template>
  <div>
    <h2>Les virus disponibles</h2>
    <span>Filtres :</span>
    <hr />
    <label for="filterpriceactive">par prix</label>
    <input type="checkbox" v-model="filterPriceActive" id="filterpriceactive">
    <label for="filternameactive">par nom</label>
    <input type="checkbox" v-model="filterNameActive" id="filterNameActive">
    <label for="filterstockactive">par stock</label>
    <input type="checkbox" v-model="filterStockActive" id="filterstockactive">
    <hr />
    <table>
      <tbody>
      <tr>
        <td v-if="filterPriceActive">
          <label for="filterprice">prix inférieur à : </label>
          <input v-model="priceFilter" id="filterprice">
        </td>
        <td v-if="filterNameActive">
          <label for="filtername">nom contient : </label>
          <input v-model="nameFilter" id="filtername">
        </td>
        <td v-if="filterStockActive">
          <label for="filterstock">en stock</label>
          <input type="checkbox" v-model="stockFilter" id="filterstock">
        </td>
      </tr>
      </tbody>
    </table>
    <hr />

    <!-- Utilisation de CheckedList modifié avec item-amount -->
    <CheckedList
        :data="formattedViruses"
        :fields="['name', 'price', 'promoText']"
        item-check
        item-amount
        :item-button="{ show: true, text: 'Ajouter' }"
        :list-button="{ show: true, text: 'Ajouter la sélection' }"
        :checked="checked"
        @checked-changed="changeSelection($event)"
        @item-button-clicked="addOneToBasket($event)"
        @list-button-clicked="addSelectionToBasket($event)"
    />
  </div>
</template>

<script setup>
import CheckedList from '@/components/CheckedList.vue'
import { ref, computed, watch, onMounted } from 'vue'
import { useShopStore } from '@/stores/shop.js'

const shopStore = useShopStore()
const priceFilter = ref(0)
const nameFilter = ref('')
const stockFilter = ref(true)
const filterPriceActive = ref(false)
const filterNameActive = ref(false)
const filterStockActive = ref(false)
const selected = ref([])

// S'assurer que la liste des virus est bien chargée au montage du composant
onMounted(() => {
  if (shopStore.viruses.length === 0) {
    shopStore.getAllViruses()
  }
})

const checked = computed(() => {
  let tab = []
  filterViruses.value.forEach(v => {
    let idx = shopStore.viruses.findIndex(el => el === v)
    tab.push(selected.value.includes(idx))
  })
  return tab
})

const filterViruses = computed(() => {
  let list = shopStore.viruses
  if (filterPriceActive.value) {
    let price = parseInt(priceFilter.value)
    if (!isNaN(price) && price > 0) {
      list = list.filter(v => v.price < price)
    }
  }
  if (filterNameActive.value && nameFilter.value) {
    list = list.filter(v => v.name.includes(nameFilter.value))
  }
  if (filterStockActive.value && stockFilter.value) {
    list = list.filter(v => v.stock > 0)
  }
  return list
})

// Formate les promotions en texte lisible pour CheckedList
const formattedViruses = computed(() => {
  return filterViruses.value.map(v => {
    let promoText = 'Aucune promo'
    if (v.promotion && v.promotion.length > 0) {
      promoText = v.promotion
          .map(p => `-${p.discount}% dès ${p.amount}`)
          .join(', ')
    }
    return {
      ...v,
      promoText: promoText
    }
  })
})

function changeSelection(idx) {
  let v = filterViruses.value[idx]
  let i = shopStore.viruses.findIndex(el => el === v)
  let j = selected.value.findIndex(el => el === i)
  if (j !== -1) {
    selected.value.splice(j, 1)
  } else {
    selected.value.push(i)
  }
}

// Ajout d'un seul virus au panier (événement item-button-clicked -> { index, amount })
function addOneToBasket(payload) {
  let virus = filterViruses.value[payload.index]
  if (virus && payload.amount > 0) {
    // Cette action sera créée dans stores/shop.js à l'étape 5.3°
    shopStore.addItemToBasket(virus, payload.amount)
  }
}

// Ajout de tous les virus cochés (événement list-button-clicked -> [{ index, amount }, ...])
function addSelectionToBasket(itemsArray) {
  itemsArray.forEach(entry => {
    let virus = filterViruses.value[entry.index]
    if (virus && entry.amount > 0) {
      shopStore.addItemToBasket(virus, entry.amount)
    }
  })
  // Désélectionne tous les items après l'ajout groupé (consigne TP4 5.2°)
  selected.value = []
}

watch(filterViruses, () => {
  selected.value = selected.value.filter(idx => {
    let v = shopStore.viruses[idx]
    return filterViruses.value.find(el => el === v)
  })
})
</script>
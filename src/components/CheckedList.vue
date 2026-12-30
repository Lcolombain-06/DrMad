<template>
  <div>
    <p v-for="(item, indexRow) in data" :key="indexRow">
      <!-- Case à cocher (si itemCheck est vrai) -->
      <input type="checkbox"
             v-if="itemCheck"
             :checked="checked[indexRow]"
             @click="$emit('checked-changed',indexRow)"
      >

      <!-- Affichage des champs demandés -->
      <span v-for="(field, indexCol) in fields" :key="indexCol">
        {{item[field]}}
      </span>

      <!-- Champ numérique de quantité, si itemAmount est vrai -->
      <input
          v-if="itemAmount"
          type="number"
          min="1"
          v-model.number="amounts[indexRow]"
          style="width: 50px; margin-right: 8px;"
      />

      <!-- Bouton par ligne -->
      <button v-if="itemButton && itemButton.show" color="grey" @click="onItemButtonClick(indexRow)">{{itemButton.text}}</button>
    </p>

    <!-- Bouton global en bas de liste -->
    <button v-if="listButton && listButton.show" color="green" @click="onListButtonClick">{{listButton.text}}</button>
  </div>
</template>

<script setup>

/* ***************************
  PROPS
 *************************** */
import {ref, watch} from "vue";

const props = defineProps({
  data: Array, // les données sources
  fields: Array, // le tableau contenant le nom des champs à afficher
  itemCheck: Boolean, // s'il y a des case à cocher
  checked: Array, // le tableau des cases cochées
  itemButton: Object, // l'objet pour les boutons d'items
  listButton: Object, // l'objet pour le bouton de liste
  itemAmount: {
    type: Boolean,
    default: false
  },
})

const emit = defineEmits(['checked-changed', 'item-button-clicked', 'list-button-clicked'])
const amounts = ref([])
watch(
    () => props.data,
    (newData) => {
      if (newData) {
        amounts.value = newData.map((_, i) => amounts.value[i] || 1)
      }
    },
    { immediate: true }
)

// Gestion du clic sur le bouton d'un item
function onItemButtonClick(index) {
  if (props.itemAmount) {
    emit('item-button-clicked', { index: index, amount: amounts.value[index] || 1 })
  } else {
    emit('item-button-clicked', index)
  }
}

// Gestion du clic sur le bouton global en bas de liste
function onListButtonClick() {
  if (props.itemAmount) {
    // Construit un tableau de couples { index, amount } uniquement pour les items cochés
    const selected = []
    if (props.checked) {
      props.checked.forEach((isChecked, index) => {
        if (isChecked) {
          selected.push({ index: index, amount: amounts.value[index] || 1 })
        }
      })
    }
    emit('list-button-clicked', selected)
  } else {
    // Envoie la liste des indices sélectionnés (utile pour d'autres listes si besoin)
    const selected = []
    if (props.checked) {
      props.checked.forEach((isChecked, index) => {
        if (isChecked) selected.push(index)
      })
    }
    emit('list-button-clicked', selected)
  }
}
</script>
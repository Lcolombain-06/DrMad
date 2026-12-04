<template>
  <div class="shop-buy-container">
    <!-- Colonne de gauche : Catalogue des virus -->
    <div class="left-panel">
      <ItemsList />
    </div>

    <!-- Colonne de droite : Panier de l'utilisateur -->
    <div class="right-panel">
      <BasketList />
    </div>
  </div>
</template>

<script setup>
import ItemsList from '@/components/ItemList.vue'
import BasketList from '@/components/BasketList.vue'
</script>

<style scoped>
.shop-buy-container {
  display: flex;
  justify-content: space-between;
  gap: 30px;
  padding: 20px;
}

.left-panel,
.right-panel {
  flex: 1;
}
</style>
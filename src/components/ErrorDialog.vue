<template>
  <!-- On n'affiche la modale que si message n'est pas vide (TD n°2 - v-if) -->
  <div v-if="message" class="modal-backdrop">
    <div class="modal-box">
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
      <!-- On émet l'événement 'close' vers le parent (TD n°4 - $emit) -->
      <button @click="$emit('close')">Fermer</button>
    </div>
  </div>
</template>

<script setup>
// Définition des props reçues du parent (TD n°3 - defineProps)
defineProps({
  title: {
    type: String,
    default: 'Erreur'
  },
  message: String
})

// Déclaration de l'événement émis (TD n°4 - defineEmits)
defineEmits(['close'])
</script>

<style scoped>
/* Le style scoped ne s'applique qu'à ce composant (TD n°2) */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-box {
  background: white;
  padding: 20px 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  text-align: center;
  max-width: 400px;
}
</style>
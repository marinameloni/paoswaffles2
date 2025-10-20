<script lang="js" setup>
import { ref, onMounted } from 'vue'

// Local sample data (no backend)
const gateaux = ref([])
const loading = ref(true)
const error = ref(null)

const sampleGateaux = [
  { id: 'g1', nom: 'Chocolat', prix: 12, photo: null },
  { id: 'g2', nom: 'Fraise', prix: 10, photo: null },
  { id: 'g3', nom: 'Vanille', prix: 9.5, photo: null }
]

const fetchGateaux = () => {
  loading.value = true
  error.value = null
  // Simulate async fetch with local data
  setTimeout(() => {
    gateaux.value = sampleGateaux
    loading.value = false
  }, 200)
}

const getImageUrl = (gateau) => gateau.photo || null

onMounted(() => {
  fetchGateaux()
})
</script>

<template>
  <div>
    <h2>Gateaux disponibles Mardi 21/10</h2>
    
    <!-- Loading state -->
    <p v-if="loading">Chargement des gâteaux...</p>
    <!-- Error state -->
    <p v-else-if="error">{{ error }}</p>
    <!-- Empty state -->
    <p v-else-if="gateaux.length === 0">Aucun gâteau disponible cette semaine.</p>
    <!-- List of gateaux -->
    <ul v-else>
      <li v-for="gateau in gateaux" :key="gateau.id">
        <img 
          v-if="gateau.photo" 
          :src="getImageUrl(gateau)" 
          :alt="gateau.nom"
        />
        <div>
          <strong>{{ gateau.nom }}</strong> - {{ gateau.prix }}€
        </div>
      </li>
    </ul>
  </div>
</template>


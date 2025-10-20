<script setup>
import { ref, onMounted } from 'vue'

const commandes = ref([])
const loading = ref(false)
const error = ref('')

async function fetchCommandes() {
  loading.value = true
  error.value = ''
  try {
    const res = await fetch('http://localhost:3000/commandes')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    commandes.value = await res.json()
  } catch (err) {
    error.value = err.message || String(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchCommandes()
})
</script>

<template>
  <div class="max-w-3xl mx-auto mt-8 p-4 bg-white rounded-lg shadow">
    <h2 class="text-lg font-bold text-pink-600 mb-4">Toutes les commandes</h2>

    <div v-if="loading" class="text-gray-500">Chargement...</div>
    <div v-else-if="error" class="text-red-500">Erreur: {{ error }}</div>

    <div v-else>
      <div v-if="!commandes.length" class="text-gray-600">Aucune commande pour l'instant.</div>

      <ul v-else class="space-y-4">
        <li v-for="cmd in commandes" :key="cmd.id" class="border p-3 rounded">
          <div class="flex justify-between">
            <div>
              <div class="font-semibold">Commande #{{ cmd.id }}</div>
              <div class="text-sm text-gray-500">Date: {{ cmd.date }}</div>
            </div>
            <div class="text-right font-bold">Total: {{ cmd.totalCommande }}€</div>
          </div>

          <ul class="mt-2">
            <li v-for="(a, i) in cmd.summary" :key="i" class="text-sm">
              {{ a.nom }} — {{ a.quantite }} × {{ a.prixUnitaire }}€ = {{ a.total }}€
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="mt-4 text-right">
      <button @click="fetchCommandes" class="px-3 py-2 bg-pink-500 text-white rounded">Rafraîchir</button>
    </div>
  </div>
</template>

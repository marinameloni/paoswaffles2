<script setup>
import { ref } from 'vue'

// Local-only implementation (no backend)
const prenom = ref('')
const date = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)

// Sample gaufres (local data) - IDs numériques pour correspondre au backend
const gaufres = ref([
  { id: 1, nom: 'Speculoos', prix: 1.5 },
  { id: 2, nom: 'Kinder Bueno', prix: 1.5 },
  { id: 3, nom: 'KitKat', prix: 1.5 },
  { id: 4, nom: 'Oreo', prix: 1.5 },
  { id: 5, nom: 'Nutella', prix: 1}
])

// Quantities keyed by gaufre id
const commande = ref({})
gaufres.value.forEach((g) => (commande.value[g.id] = 0))

// Local summary generated on submit
const commandesResume = ref([])

function computeTotal() {
  let total = 0
  for (const g of gaufres.value) {
    const q = Number(commande.value[g.id] || 0)
    total += q * g.prix
  }
  return Number(total.toFixed(2))
}

async function envoyerCommande(e) {
  e && e.preventDefault()
  error.value = ''
  success.value = false

  if (!prenom.value) {
    error.value = "Veuillez indiquer un prénom."
    return
  }
  if (!date.value) {
    error.value = "Veuillez indiquer une date."
    return
  }

  // Build articles payload for backend (gateauId numeric)
  const articles = []
  for (const g of gaufres.value) {
    const q = Number(commande.value[g.id] || 0)
    if (q > 0) {
      articles.push({ gateauId: g.id, quantite: q })
    }
  }

  if (articles.length === 0) {
    error.value = 'Veuillez choisir au moins une gaufre.'
    return
  }

  loading.value = true
  try {
    const res = await fetch('http://localhost:3000/commande', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ articles })
    })

    if (!res.ok) {
      const body = await res.json().catch(() => null)
      throw new Error(body && body.error ? body.error : `Erreur ${res.status}`)
    }

    const data = await res.json()

    // Backend returns { commande: [...], totalCommande }
    commandesResume.value = data.commande || []
    success.value = true

    // reset quantities
    for (const g of gaufres.value) commande.value[g.id] = 0
  } catch (err) {
    error.value = err.message || String(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
    <h2 class="text-2xl font-bold text-pink-600 mb-6 text-center">Commander des Gaufres</h2>

    <form @submit="envoyerCommande" class="space-y-5">
      <div>
        <label class="block text-gray-700 font-semibold mb-1">Prénom :</label>
        <input type="text" v-model="prenom" required class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400" />
      </div>

      <div>
        <label class="block text-gray-700 font-semibold mb-1">Choisissez vos gaufres et quantités :</label>
        <div v-if="loading" class="text-gray-500">Chargement...</div>
        <div v-else>
          <div v-for="g in gaufres" :key="g.id" class="flex items-center mb-2">
            <div class="flex-1">
              <div class="font-medium">{{ g.nom }}</div>
              <div class="text-sm text-gray-500">{{ g.prix }}€</div>
            </div>
            <div class="text-right mr-3">{{ (commande[g.id] || 0) }} ×</div>
            <input type="number" min="0" :max="99" v-model.number="commande[g.id]" class="w-16 border border-gray-300 rounded px-2 py-1 ml-2 text-center focus:outline-none focus:ring-2 focus:ring-pink-400" placeholder="0" />
          </div>
        </div>
      </div>

      <div>
        <label for="date" class="block text-gray-700 font-semibold mb-1">Pour quelle date ?</label>
        <input id="date" type="date" v-model="date" required class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400" />
      </div>

      <div class="text-right font-semibold">Total estimé : {{ computeTotal() }}€</div>

      <div v-if="error" class="text-red-500 font-semibold">{{ error }}</div>
      <div v-if="success" class="text-green-600 font-semibold">Commande simulée localement !</div>

      <div v-if="commandesResume.length" class="mt-4">
        <h3 class="font-bold mb-2 text-pink-500">Résumé des commandes :</h3>
        <ul>
          <li v-for="(cmd, idx) in commandesResume" :key="idx" class="mb-1">
            <span class="font-semibold">{{ cmd.nom }}</span> —
            <span>Quantité : {{ cmd.quantite }}</span> —
            <span>Prix unitaire : {{ cmd.prix }}€</span> —
            <span>Total : {{ cmd.total }}€</span>
          </li>
        </ul>
      </div>

      <button type="submit" class="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded transition">Envoyer la commande</button>
    </form>
  </div>
</template>
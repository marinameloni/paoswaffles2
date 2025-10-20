const express = require('express')
const router = express.Router()
const { gateaux, commandes } = require('../data')
let nextId = 1

// Helper: find gateau by id
function findGateau(id) {
  return gateaux.find((g) => g.id === id)
}

// POST /commande - receive an order and return summary
router.post('/', (req, res) => {
  const body = req.body
  if (!body || !Array.isArray(body.articles)) {
    return res.status(400).json({ error: 'Payload invalide. Attendu: { articles: [ { gateauId, quantite } ] }' })
  }

  const summary = []
  let totalCommande = 0

  for (const item of body.articles) {
    const gateauId = Number(item.gateauId)
    const quantite = Number(item.quantite)

    if (!Number.isInteger(quantite) || quantite < 1 || quantite > 10) {
      return res.status(400).json({ error: `Quantité invalide pour gateauId=${gateauId}. Doit être un entier entre 1 et 10.` })
    }

    const g = findGateau(gateauId)
    if (!g) {
      return res.status(404).json({ error: `Gateau avec id=${gateauId} introuvable.` })
    }

    const total = Number((g.prix * quantite).toFixed(2))
    summary.push({ nom: g.nom, quantite, prixUnitaire: g.prix, total })
    totalCommande += total
  }

  totalCommande = Number(totalCommande.toFixed(2))

  // store the commande in memory
  const saved = {
    id: nextId++,
    date: new Date().toISOString(),
    articles: body.articles,
    summary,
    totalCommande
  }
  commandes.push(saved)

  res.json({ commande: summary, totalCommande })
})

module.exports = router

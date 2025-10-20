const express = require('express')
const router = express.Router()
const { commandes } = require('../data')

// GET /commandes - list all commandes
router.get('/', (req, res) => {
  res.json(commandes)
})

// GET /commandes/:id - get a single commande by id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const cmd = commandes.find((c) => c.id === id)
  if (!cmd) return res.status(404).json({ error: 'Commande non trouvée' })
  res.json(cmd)
})

module.exports = router

const express = require('express')
const router = express.Router()
const { gateaux } = require('../data')

// GET /gateaux - return list of gateaux
router.get('/', (req, res) => {
  res.json(gateaux)
})

// GET /gateaux/:id - return a single gateau by id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const g = gateaux.find((x) => x.id === id)
  if (!g) return res.status(404).json({ error: 'Gateau non trouvé' })
  res.json(g)
})

module.exports = router

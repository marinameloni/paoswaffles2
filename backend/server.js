// PausWaffles - simple Express backend (in-memory)
// Usage: npm install && npm start

const express = require('express')
const path = require('path')
const gateauxRouter = require('./routes/gateaux')
const commandeRouter = require('./routes/commande')
const commandesRouter = require('./routes/commandes')
const app = express()
const cors = require('cors');

app.use(cors())

// JSON parser
app.use(express.json())

// Routes
app.use('/gateaux', gateauxRouter)
app.use('/commande', commandeRouter)
app.use('/commandes', commandesRouter)

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }))

// 404
app.use((req, res) => res.status(404).json({ error: 'Not found' }))

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`PaosWaffles backend listening on http://0.0.0.0:${PORT}`)
})


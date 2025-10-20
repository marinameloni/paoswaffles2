// In-memory data for PausWaffles
// Four gateaux (gaufres) as requested

const gateaux = [
  { id: 1, nom: 'Speculoos', description: 'Gaufre au spéculoos, croustillante et sucrée.', prix: 1.5 },
  { id: 2, nom: 'Kinder Bueno', description: 'Gaufre garnie de crème et Kinder Bueno.', prix: 1.5 },
  { id: 3, nom: 'KitKat', description: 'Gaufre recouverte de KitKat émietté.', prix: 1.5 },
  { id: 4, nom: 'Oreo', description: 'Gaufre Oreo, pour les amoureux du biscuit.', prix: 1.5 }
  ,{ id: 5, nom: 'Nutella', description: 'Gaufre simple au nutella.', prix: 1 },
]

// Simple in-memory orders store (auto-increment id)
let commandes = []
let nextCommandeId = 1

module.exports = {
  gateaux,
  commandes,
  nextCommandeId
}

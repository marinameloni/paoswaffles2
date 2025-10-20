PausWaffles - Express backend (in-memory)

Quick start

1. Go to the backend folder:

   cd backend

2. Install dependencies:

   npm install

3. Start the server:

   npm start

By default the server runs on http://localhost:3000

Routes

- GET /gateaux - list all gateaux
- GET /gateaux/:id - get details for a gateau
- POST /commande - submit a commande (JSON body { articles: [ { gateauId, quantite } ] })

Notes

- Data is stored in memory only (useful for local dev). Restarting the server resets orders.
- CORS is enabled for local dev (origin '\*'). Update for production.

# Run the ZADNA frontend

Requires Node.js 20 or newer (tested with Node 22).

    npm ci
    npm run dev        # http://localhost:5173

Demo mode is on by default (no backend needed). Password for all demo accounts: `zadna2026`
customer@demo.dz, supplier1@demo.dz, local.alger@demo.dz, regional.north@demo.dz, agent@demo.dz, admin@demo.dz

Production build: `npm run build` then `npm run preview` (http://localhost:4173).

Real backend: copy `.env.example` to `.env.local`, set `VITE_USE_MOCKS=false` and `VITE_API_URL`,
then restart (or rebuild). For `npm run preview`, add http://localhost:4173 to the backend's `CORS_ORIGINS`.

Old demo data can be cleared through the browser's "Clear site data".

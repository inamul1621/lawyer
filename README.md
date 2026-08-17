# Anaya Mehta Legal — deployment-ready full-stack site

## Project layout

- `frontend/` — static responsive client website, built for Vercel
- `backend/` — Node HTTP API and record storage, deployed to Render
- `render.yaml` — Render Blueprint configuration

## Deploy the backend to Render

1. Push this repository to GitHub and create a Render Blueprint from that repository. Render reads `render.yaml`.
2. In Render environment variables, set `CORS_ORIGIN` to the final Vercel URL, for example `https://anaya-mehta-legal.vercel.app`. Render creates `ADMIN_API_KEY`; save it for dashboard access.
3. Deploy. Copy the service URL, e.g. `https://anaya-mehta-legal-api.onrender.com`.

The starter uses JSON persistence at `backend/data/records.json`. Render's filesystem is ephemeral; add a Render disk or migrate this data layer to Postgres before handling real client data.

## Deploy the frontend to Vercel

1. Import the same GitHub repository in Vercel.
2. Set **Root Directory** to `frontend`.
3. Add `API_BASE_URL` as an environment variable: the Render URL plus `/api`, e.g. `https://anaya-mehta-legal-api.onrender.com/api`.
4. Deploy. Vercel runs `npm run build` and publishes `frontend/dist`.
5. Copy the Vercel URL into Render's `CORS_ORIGIN`, then redeploy Render if necessary.

## Local run

```powershell
$env:ADMIN_API_KEY='a-local-admin-secret'
cd backend
npm start
```

Open `http://localhost:3000`. For a standalone frontend build, run `npm run build` in `frontend/` after setting `API_BASE_URL`.

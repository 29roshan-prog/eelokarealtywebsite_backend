# Eeloka Realty — API (Node + Express + MongoDB)

Backend for the Eeloka Realty website and admin panel. The frontend lives in a separate repo (`eeloka-frontend`).

## Requirements
- Node.js 20+
- MongoDB Community Server running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

## Setup
```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev                 # http://localhost:5000/api/health
```

On first start with an empty database the server adds the 13 starter properties and the admin login automatically. Existing data is never changed.

| Script | What it does |
|---|---|
| `npm run dev` | start with auto-restart on file changes |
| `npm start` | start for production |
| `npm run seed` | create/reset the admin login from `.env`, add starter properties if none |
| `npm run seed:samples` | also add sample leads and pending listings (removable in Admin → Settings) |

## Environment (`.env`)
| Key | Example | Notes |
|---|---|---|
| `PORT` | `5000` | |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/eeloka` | |
| `JWT_SECRET` | long random string | **change before deploying** |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | `admin@eeloka.com` / `Eeloka@2026` | **change before deploying**, then run `npm run seed` |
| `WHATSAPP_NUMBER` | `919591188666` | also editable in Admin → Settings |
| `CLIENT_URL` | `http://localhost:5173` | the frontend's address(es), comma-separated — used for CORS. In production add your website domain, e.g. `https://eeloka.com,https://www.eeloka.com` |

## Notes
- Uploaded listing photos are stored in `uploads/` and served at `/uploads/...`. On hosts with temporary disks (Render, Railway, Heroku) attach a persistent disk or they will be lost on redeploy.
- API routes: `/api/*` public, `/api/auth/*` site accounts, `/api/admin/*` admin (JWT, admin role).

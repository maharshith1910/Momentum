# Momentum — Cloud Deployment Guide

> Full-stack habit tracker: **React/Vite** frontend + **Spring Boot** backend + **PostgreSQL**.

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/) installed
- Git repository pushed to GitHub
- A cloud account (Railway, Render, or a VPS)

---

## Option 1: Local / VPS with Docker Compose (Recommended for full control)

### 1. Clone and configure

```bash
git clone https://github.com/YOUR_USERNAME/Momentum.git
cd Momentum
cp .env.example .env
```

Edit `.env` and fill in:
- `DB_PASSWORD` — a strong random password
- `JWT_SECRET` — run `openssl rand -hex 64` to generate one
- `CORS_ALLOWED_ORIGINS` — your production domain (e.g. `https://momentum.yourdomain.com`)
- `VITE_API_BASE_URL` — your backend URL (e.g. `https://api.momentum.yourdomain.com`)

### 2. Build and start

```bash
docker-compose up --build -d
```

- **Frontend** → http://localhost (port 80)
- **Backend** → http://localhost:8080
- **Database** → localhost:5432

### 3. View logs

```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

### 4. Update / redeploy

```bash
git pull
docker-compose up --build -d
```

---

## Option 2: Railway (Easiest — 1-click)

Railway supports Docker natively.

1. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub repo**
2. Add **three services**:
   - **PostgreSQL** (Railway plugin — auto-injects `DATABASE_URL`)
   - **Backend** → point to `/backend`, Railway detects Dockerfile
   - **Frontend** → point to `/frontend/momentum-frontend`, Railway detects Dockerfile
3. Set environment variables per the `.env.example` in each service's settings
4. Set **custom domains** in Railway's networking tab

**Backend env vars to add on Railway:**
```
SPRING_DATASOURCE_URL=jdbc:postgresql://${{Postgres.PGHOST}}:${{Postgres.PGPORT}}/${{Postgres.PGDATABASE}}
SPRING_DATASOURCE_USERNAME=${{Postgres.PGUSER}}
SPRING_DATASOURCE_PASSWORD=${{Postgres.PGPASSWORD}}
JWT_SECRET=<generate with openssl rand -hex 64>
CORS_ALLOWED_ORIGINS=https://your-frontend-domain.railway.app
```

**Frontend env vars to add on Railway:**
```
VITE_API_BASE_URL=https://your-backend-domain.railway.app
```

---

## Option 3: Render (Free tier available)

1. Go to [render.com](https://render.com) → **New +** → **Web Service**

### Backend (Web Service):
- **Environment**: Docker
- **Root directory**: `backend`
- **Dockerfile path**: `./Dockerfile`
- Add all env vars from `.env.example`

### Database:
- **New +** → **PostgreSQL** (free tier available)
- Copy the connection string into backend's `SPRING_DATASOURCE_URL`

### Frontend (Static Site):
- **New +** → **Static Site** (or Web Service with Docker)
- **Root directory**: `frontend/momentum-frontend`
- **Build command**: `npm ci && npm run build`
- **Publish directory**: `dist`
- Set `VITE_API_BASE_URL` to your backend Render URL

### Auto-Deploy:
Render automatically redeploys on every push to `main`.

---

## Option 4: DigitalOcean App Platform

1. Push to GitHub
2. Go to [cloud.digitalocean.com/apps](https://cloud.digitalocean.com/apps) → **Create App**
3. Connect your GitHub repo
4. DigitalOcean will detect services from Dockerfiles
5. Add a **Database** component (managed PostgreSQL)
6. Set environment variables matching `.env.example`
7. Deploy

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `DB_NAME` | ✅ | PostgreSQL database name |
| `DB_USER` | ✅ | PostgreSQL username |
| `DB_PASSWORD` | ✅ | PostgreSQL password (strong, random) |
| `JWT_SECRET` | ✅ | Secret for signing JWTs (min 64 chars) |
| `JWT_EXPIRATION` | ✅ | JWT expiry in ms (default: 86400000 = 24h) |
| `SPRING_PROFILE` | ✅ | Spring active profile (`prod`) |
| `DDL_AUTO` | ✅ | Hibernate DDL mode (`create` first run, then `update`) |
| `CORS_ALLOWED_ORIGINS` | ✅ | Your frontend URL for CORS |
| `VITE_API_BASE_URL` | ✅ | Backend API URL for frontend |

---

## CI/CD — GitHub Actions

The workflow at `.github/workflows/deploy.yml` automatically:

1. **On every PR**: Type-checks frontend + builds backend JAR
2. **On push to `main`**: Builds and pushes Docker images to GitHub Container Registry (GHCR)

To enable:
- No secrets needed for GHCR (uses `GITHUB_TOKEN` automatically)
- Optional: Add `RENDER_DEPLOY_HOOK_URL` secret and uncomment the deploy step

---

## Security Checklist Before Going Live

- [ ] `JWT_SECRET` is random, long (≥ 64 chars), and not committed to git
- [ ] `DB_PASSWORD` is strong and not committed to git
- [ ] `.env` is in `.gitignore`
- [ ] `CORS_ALLOWED_ORIGINS` is set to your exact frontend domain (not `*`)
- [ ] `DDL_AUTO` is changed from `create` to `update` after first deploy
- [ ] HTTPS is enforced on both frontend and backend domains

---

## Health Checks

- **Frontend**: `GET http://localhost/health` → `200 OK`
- **Backend**: `GET http://localhost:8080/actuator/health` → `{"status":"UP"}`

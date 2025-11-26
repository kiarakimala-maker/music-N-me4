# Beginner's Guide — Run & Deploy

## 1) Download & unzip
- Download the attached `musicnme_project.zip` and unzip.

## 2) Fill environment variables
- Copy `.env.example` to `.env` in the project root and replace values.

## 3) Run with Docker (recommended for beginners)
- Install Docker Desktop.
- From project root:
  ```bash
  chmod +x launch.sh
  ./launch.sh
  ```
- This will run Postgres, MinIO, API (backend) and Frontend.

## 4) Develop locally without Docker
- Backend:
  - `cd backend`
  - `npm ci`
  - `cp .env.example .env` and fill values
  - `npx prisma migrate dev --name init`
  - `npm run dev`
- Frontend:
  - `cd frontend`
  - `npm ci`
  - `cp .env.example .env` and fill values
  - `npm run dev`

## 5) Deploying frontend
- Recommended: Vercel (free tier for Next.js).
  - Connect GitHub repo, set environment variables in Vercel dashboard (copy from `.env.example`).
  - Push to `main` branch.

## 6) Deploying backend & DB
- Recommended: Render / Railway / Fly.
  - Use a managed Postgres (create DB), set `DATABASE_URL`.
  - Use S3 (AWS) instead of MinIO in production; set S3 env vars.
  - Ensure `JWT_SECRET`, `NEXTAUTH_SECRET`, `STRIPE_SECRET_KEY`, `MINTER_PRIVATE_KEY` are set.

## 7) OAuth (Google)
- Create OAuth credentials at Google Cloud → OAuth consent → Credentials.
- Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env` and in Vercel/Railway secrets.
- NextAuth is prewired in frontend skeleton.

## 8) Stripe
- Create a Stripe account, get API keys.
- Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`.
- Deploy webhook endpoint from backend and register in Stripe dashboard.

## 9) MNM token (Hardhat)
- `cd hardhat`
- `npm ci`
- Fill `hardhat/.env` with provider and private key for Sepolia or testnet.
- `npx hardhat run scripts/deploy.ts --network sepolia`
- Copy `MNM_CONTRACT_ADDRESS` to backend env.

## 10) Next steps
- Replace placeholder UI with your branding
- Add tests
- Set up monitoring and backups

If you'd like, I can:
- Walk you through running the project step-by-step (I will guide each terminal command).
- Create a GitHub repo and push these files for you (I will provide the exact git commands to run).

# Music-n-Me — Starter Project

This zip contains a complete starter project (frontend + backend), Docker config, CI/CD workflow, and integration skeletons for:
- OAuth (NextAuth skeleton)
- Stripe (payment & webhook skeleton)
- MNM token (Hardhat + ethers.js skeleton)

Files included:
- `docker-compose.yml` — local dev with Postgres + MinIO + api + frontend
- `launch.sh` — convenience launcher
- `frontend/` — Next.js app (app router) with Tailwind and a simple player
- `backend/` — Node/Express TypeScript API with upload + storage + prisma schema
- `.env.example` — env variable examples
- `.github/workflows/ci.yml` — CI build/test workflow for GitHub Actions
- `hardhat/` — minimal Hardhat project for MNM token

Read the `GUIDE.md` for step-by-step beginner instructions.

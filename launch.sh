#!/usr/bin/env bash
set -e
if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env created from example. Please edit it with real values."
fi
docker-compose up --build -d
echo "Services started. Frontend: http://localhost:3000  API: http://localhost:4000  MinIO console: http://localhost:9001"

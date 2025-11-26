OAuth (Google)
- Create OAuth credentials in Google Cloud Console.
- Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in environment.

Stripe
- Create Stripe account and get keys. Test mode is fine for development.
- Set STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET.
- Use the stripe CLI to forward webhooks during local dev:
  stripe listen --forward-to localhost:4000/api/stripe-webhook

MNM Hardhat
- Fill RPC_URL_SEPOLIA and MINTER_PRIVATE_KEY in .env
- Run `npm ci && npm run deploy` in /hardhat
- Set MNM_CONTRACT_ADDRESS in backend env after deploy.

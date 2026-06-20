# Copy this file to .env and fill in real values.
# NEVER commit your real .env file to GitHub — it's already in .gitignore below.

# Stripe secret key (starts with sk_test_ for testing, sk_live_ for real charges)
STRIPE_SECRET_KEY=

# Stripe webhook signing secret (from the Stripe dashboard, after you create
# a webhook endpoint pointing at /api/checkout/webhook)
STRIPE_WEBHOOK_SECRET=

# The URL your frontend is served from (used for Stripe redirect URLs)
FRONTEND_URL=http://localhost:4242

PORT=4242

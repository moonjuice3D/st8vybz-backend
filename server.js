{
  "name": "str8vybz-backend",
  "version": "1.0.0",
  "description": "Backend API for the STR8 VYBZ site — products, Stripe checkout, waitlist.",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "stripe": "^16.2.0"
  }
}

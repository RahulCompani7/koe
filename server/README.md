# Koe server

Express + MongoDB backend for the Koe ordering agent. Phase 1: WhatsApp only.

```
src/
  index.ts              express app
  config/env.ts         env loading + validation
  db/connect.ts         mongoose connection
  models/               Restaurant, Order, Conversation
  whatsapp/webhook.ts   GET verify + POST receive
  whatsapp/send.ts      outbound messages via Graph API
  agent/tools.ts        tool schemas the model can call
  agent/orderAgent.ts   the conversation loop
  services/orderService.ts   applies tool calls to the order
  routes/orders.ts      dashboard API
```

The agent never writes to the database itself. It calls a tool, the server
applies it, and the tool result goes back into the conversation. Prices and
totals stay authoritative on our side.

The model is Gemini 2.5 Flash on Google's free tier (1,500 requests/day, no
card required). Because the agent only depends on function calling, swapping
providers means rewriting `agent/orderAgent.ts` and the schemas in
`agent/tools.ts` — nothing else changes.

## Setup

### 0. Gemini API key

aistudio.google.com → **Get API key** → create one in a new project. Paste it
into `.env` as `GEMINI_API_KEY`. No billing setup needed.

### 1. Meta WhatsApp sandbox

1. Go to developers.facebook.com → **My Apps** → **Create App** → type
   **Business**.
2. In the app, find **WhatsApp** in the product list and click **Set up**.
   Meta provisions a free test number and a WhatsApp Business Account.
3. Open **WhatsApp → API Setup**. Note the **Phone number ID** and click
   **Generate access token** (this one expires in 24 hours — fine for now).
4. Still on that page, under the **To** field, add your own phone number as
   a test recipient and verify the code. The test number can only message
   the (up to 5) numbers you add here.

### 2. Run it locally

```bash
cd server
npm install
cp .env.example .env      # fill in the values from step 1
npm run seed              # creates a restaurant + menu bound to your number
npm run dev
```

### 3. Point the webhook at your machine

Meta needs a public HTTPS URL, so tunnel your local port:

```bash
npx ngrok http 8080
```

Then in **WhatsApp → Configuration → Webhook**, click Edit and set:

- **Callback URL**: `https://<your-ngrok-subdomain>.ngrok-free.app/whatsapp/webhook`
- **Verify token**: the same string you put in `WHATSAPP_VERIFY_TOKEN`

Click **Verify and save** — the GET handler echoes `hub.challenge` back.
Then **Manage** the webhook fields and subscribe to **messages**.

### 4. Try it

Message your test number from the phone you registered:

> hi, two paneer tikka and a naan

The agent should add the items, ask for your address, read it back, and
confirm. Check the order landed:

```bash
curl "http://localhost:8080/api/orders?status=confirmed"
```

## Notes

- The 24-hour token needs replacing with a System User token before any
  real use, and the test number can't message arbitrary customers — that
  needs a real business number through a BSP (Gupshup, Interakt).
- Handoff currently just logs. Wiring it to actually alert staff is Phase 3.

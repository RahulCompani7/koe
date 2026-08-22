import express from "express";
import { env } from "./config/env.js";
import { connectDb } from "./db/connect.js";
import { whatsappRouter } from "./whatsapp/webhook.js";
import { ordersRouter } from "./routes/orders.js";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/whatsapp", whatsappRouter);
app.use("/api", ordersRouter);

async function main() {
  await connectDb();
  app.listen(env.port, () => {
    console.log(`[server] listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  console.error("[server] failed to start", err);
  process.exit(1);
});

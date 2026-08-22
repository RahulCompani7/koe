import { Router } from "express";
import { env } from "../config/env.js";
import { Restaurant } from "../models/Restaurant.js";
import { Conversation } from "../models/Conversation.js";
import { sendText } from "./send.js";
import { runAgentTurn } from "../agent/orderAgent.js";
import { getOrCreateDraft } from "../services/orderService.js";

export const whatsappRouter = Router();

/**
 * Meta calls this once when you save the webhook in the app dashboard.
 * Echo hub.challenge back as plain text or verification fails.
 */
whatsappRouter.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === env.whatsapp.verifyToken) {
    console.log("[whatsapp] webhook verified");
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

whatsappRouter.post("/webhook", async (req, res) => {
  // Ack immediately — Meta retries anything slower than a few seconds.
  res.sendStatus(200);

  try {
    const value = req.body?.entry?.[0]?.changes?.[0]?.value;
    const message = value?.messages?.[0];
    if (!message || message.type !== "text") return;

    const from: string = message.from;
    const text: string = message.text.body;
    const phoneNumberId: string = value.metadata.phone_number_id;
    const profileName: string | undefined = value.contacts?.[0]?.profile?.name;

    const restaurant = await Restaurant.findOne({
      whatsappPhoneNumberId: phoneNumberId,
    });
    if (!restaurant) {
      console.warn("[whatsapp] no restaurant for phone_number_id", phoneNumberId);
      return;
    }

    const conversation =
      (await Conversation.findOne({
        restaurantId: restaurant._id,
        customerPhone: from,
      })) ??
      (await Conversation.create({
        restaurantId: restaurant._id,
        customerPhone: from,
        turns: [],
      }));

    const order = await getOrCreateDraft(restaurant._id, from);
    if (profileName && !order.customerName) {
      order.customerName = profileName;
      await order.save();
    }

    const { reply, handoff } = await runAgentTurn(
      { restaurant, order, customerPhone: from },
      conversation.turns.map((t: any) => ({ role: t.role, text: t.text })),
      text,
    );

    conversation.turns.push({ role: "user", text } as any);
    conversation.turns.push({ role: "assistant", text: reply } as any);
    conversation.turns = conversation.turns.slice(-20) as any;
    conversation.activeOrderId = order._id as never;
    await conversation.save();

    if (handoff) {
      console.warn(`[handoff] ${from} — ${handoff}`);
      // Phase 3: notify staff here (call transfer, dashboard alert).
    }

    await sendText(from, reply);
  } catch (err) {
    console.error("[whatsapp] handler error", err);
  }
});

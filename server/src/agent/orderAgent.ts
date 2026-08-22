import { GoogleGenAI, type Content, type Part } from "@google/genai";
import { env } from "../config/env.js";
import { tools } from "./tools.js";
import * as orders from "../services/orderService.js";
import type { HydratedDocument } from "mongoose";

const client = new GoogleGenAI({ apiKey: env.geminiKey });

const MODEL = "gemini-2.5-flash";
const MAX_TURNS = 12;

type Ctx = {
  restaurant: any;
  order: HydratedDocument<any>;
  customerPhone: string;
};

function systemPrompt(restaurant: any, order: any) {
  const menu = restaurant.menu
    .filter((m: any) => m.available)
    .map((m: any) => `- ${m.name} — ₹${m.price}`)
    .join("\n");

  const draft = order.lines.length
    ? order.lines
        .map((l: any) => `- ${l.qty}× ${l.name} (₹${l.unitPrice} each)`)
        .join("\n")
    : "(nothing yet)";

  return `You are the order-taker for ${restaurant.name}, replying on WhatsApp.

Menu — these are the ONLY things you can sell:
${menu}

Current draft order:
${draft}
Delivery address on file: ${order.address ?? "(none yet)"}

How to behave:
- Keep replies short. This is WhatsApp, not email. One or two sentences.
- Never invent menu items or prices. If they ask for something not listed, say so and suggest the closest thing that is.
- Collect the items first, then the delivery address.
- Always read the address back and get an explicit yes before calling confirm_order.
- Never state a total yourself — the tool result tells you the real total.
- If you can't understand them after one clarifying question, or they're upset, call handoff_to_staff.
- Match the customer's language if you can do so confidently; otherwise hand off.`;
}

async function applyTool(
  ctx: Ctx,
  name: string,
  args: Record<string, any>,
): Promise<{ result: string; handoff?: string }> {
  switch (name) {
    case "add_items":
      return {
        result: await orders.addItems(ctx.order, ctx.restaurant, args.items),
      };
    case "remove_item":
      return { result: await orders.removeItem(ctx.order, args.name) };
    case "set_address":
      return {
        result: await orders.setAddress(ctx.order, args.address, args.landmark),
      };
    case "confirm_order":
      return { result: await orders.confirmOrder(ctx.order) };
    case "cancel_order":
      return { result: await orders.cancelOrder(ctx.order) };
    case "handoff_to_staff":
      return {
        result: "Handed off to staff. Tell the customer someone will call.",
        handoff: args.reason,
      };
    default:
      return { result: `Unknown tool ${name}` };
  }
}

/**
 * Runs one turn of the conversation: feed history + the new message to the
 * model, apply any function calls, and return the text to send back.
 */
export async function runAgentTurn(
  ctx: Ctx,
  history: { role: "user" | "assistant"; text: string }[],
  incoming: string,
): Promise<{ reply: string; handoff?: string }> {
  const contents: Content[] = history.slice(-MAX_TURNS).map((t) => ({
    role: t.role === "assistant" ? "model" : "user",
    parts: [{ text: t.text }],
  }));
  contents.push({ role: "user", parts: [{ text: incoming }] });

  let handoff: string | undefined;

  // Loop so the model can call a tool, see the result, then reply.
  for (let hop = 0; hop < 4; hop++) {
    const response = await client.models.generateContent({
      model: MODEL,
      contents,
      config: {
        systemInstruction: systemPrompt(ctx.restaurant, ctx.order),
        tools: [{ functionDeclarations: tools }],
        maxOutputTokens: 600,
      },
    });

    const calls = response.functionCalls ?? [];

    if (calls.length === 0) {
      const text = (response.text ?? "").trim();
      return { reply: text || "Sorry — could you say that again?", handoff };
    }

    // Echo the model's own function-call turn back into the history.
    contents.push({
      role: "model",
      parts: calls.map((c) => ({
        functionCall: { name: c.name, args: c.args },
      })) as Part[],
    });

    const responseParts: Part[] = [];
    for (const call of calls) {
      const { result, handoff: h } = await applyTool(
        ctx,
        call.name ?? "",
        (call.args ?? {}) as Record<string, any>,
      );
      if (h) handoff = h;
      responseParts.push({
        functionResponse: {
          name: call.name,
          response: { result },
        },
      });
    }

    contents.push({ role: "user", parts: responseParts });
  }

  return { reply: "Let me get someone to help you with that.", handoff: "loop" };
}

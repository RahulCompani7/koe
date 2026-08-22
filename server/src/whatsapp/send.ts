import { env } from "../config/env.js";

const GRAPH = "https://graph.facebook.com/v21.0";

/**
 * Send a plain text WhatsApp message. Only works inside the 24-hour
 * customer service window — outside it you need an approved template.
 */
export async function sendText(to: string, body: string) {
  const res = await fetch(
    `${GRAPH}/${env.whatsapp.phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.whatsapp.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { preview_url: false, body },
      }),
    },
  );

  if (!res.ok) {
    const detail = await res.text();
    console.error("[whatsapp] send failed", res.status, detail);
    return false;
  }
  return true;
}

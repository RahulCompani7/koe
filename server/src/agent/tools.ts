import { Type, type FunctionDeclaration } from "@google/genai";

/**
 * The agent never writes to the database directly — it calls one of these
 * tools and the server applies it. That keeps prices, totals and order
 * state authoritative on our side rather than whatever the model said.
 */
export const tools: FunctionDeclaration[] = [
  {
    name: "add_items",
    description:
      "Add one or more menu items to the customer's draft order. Use the exact menu item name. If the customer asks for something not on the menu, do not call this — tell them it isn't available.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        items: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: "Exact menu item name",
              },
              qty: { type: Type.INTEGER },
            },
            required: ["name", "qty"],
          },
        },
      },
      required: ["items"],
    },
  },
  {
    name: "remove_item",
    description:
      "Remove a menu item from the draft order, e.g. when the customer changes their mind.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "Exact menu item name" },
      },
      required: ["name"],
    },
  },
  {
    name: "set_address",
    description:
      "Record the delivery address once the customer has given it. Always read the address back to the customer in your reply and ask them to confirm it before calling confirm_order.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        address: { type: Type.STRING },
        landmark: {
          type: Type.STRING,
          description: "Nearby landmark, if the customer mentioned one",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "confirm_order",
    description:
      "Finalise the order. Only call this after the customer has explicitly confirmed both the items and the address read back to them.",
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: "cancel_order",
    description:
      "Cancel the customer's current order when they ask to cancel it.",
    parameters: { type: Type.OBJECT, properties: {} },
  },
  {
    name: "handoff_to_staff",
    description:
      "Escalate to a human. Call this when the customer is upset, asks for something you cannot do, speaks a language you cannot handle, or the request is ambiguous after you have already asked once to clarify.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        reason: { type: Type.STRING },
      },
      required: ["reason"],
    },
  },
];

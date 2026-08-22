import { Schema, model, type InferSchemaType } from "mongoose";

const MenuItemSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    // aliases let the agent match "paneer tikka" to "Paneer Tikka (8pc)"
    aliases: { type: [String], default: [] },
    available: { type: Boolean, default: true },
  },
  { _id: true },
);

const RestaurantSchema = new Schema(
  {
    name: { type: String, required: true },
    // the WhatsApp phone number id this restaurant receives orders on
    whatsappPhoneNumberId: { type: String, required: true, index: true },
    deliveryAreas: { type: [String], default: [] },
    menu: { type: [MenuItemSchema], default: [] },
  },
  { timestamps: true },
);

export type MenuItem = InferSchemaType<typeof MenuItemSchema>;
export type RestaurantDoc = InferSchemaType<typeof RestaurantSchema>;

export const Restaurant = model("Restaurant", RestaurantSchema);

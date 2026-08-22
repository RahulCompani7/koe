import { Schema, model, Types, type InferSchemaType } from "mongoose";

const TurnSchema = new Schema(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    text: { type: String, required: true },
    at: { type: Date, default: Date.now },
  },
  { _id: false },
);

/**
 * One rolling conversation per customer per restaurant. We keep the last
 * N turns so the agent has context without unbounded token growth.
 */
const ConversationSchema = new Schema(
  {
    restaurantId: {
      type: Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    customerPhone: { type: String, required: true, index: true },
    turns: { type: [TurnSchema], default: [] },
    activeOrderId: { type: Types.ObjectId, ref: "Order" },
  },
  { timestamps: true },
);

ConversationSchema.index({ restaurantId: 1, customerPhone: 1 }, { unique: true });

export type ConversationDoc = InferSchemaType<typeof ConversationSchema>;

export const Conversation = model("Conversation", ConversationSchema);

import { Schema, model, Types, type InferSchemaType } from "mongoose";

const OrderLineSchema = new Schema(
  {
    name: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true },
  },
  { _id: false },
);

/**
 * An order starts as a `draft` while the customer is still talking to the
 * agent, becomes `confirmed` once they say yes, and is then accepted or
 * rejected by the restaurant from the dashboard.
 */
const OrderSchema = new Schema(
  {
    restaurantId: {
      type: Types.ObjectId,
      ref: "Restaurant",
      required: true,
      index: true,
    },
    customerPhone: { type: String, required: true, index: true },
    customerName: { type: String },
    lines: { type: [OrderLineSchema], default: [] },
    address: { type: String },
    landmark: { type: String },
    addressConfirmed: { type: Boolean, default: false },
    total: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["draft", "confirmed", "accepted", "rejected", "cancelled"],
      default: "draft",
      index: true,
    },
    channel: { type: String, enum: ["whatsapp", "voice"], default: "whatsapp" },
  },
  { timestamps: true },
);

OrderSchema.methods.recalculate = function recalculate() {
  this.total = this.lines.reduce(
    (sum: number, l: { qty: number; unitPrice: number }) =>
      sum + l.qty * l.unitPrice,
    0,
  );
  return this.total;
};

export type OrderDoc = InferSchemaType<typeof OrderSchema>;

export const Order = model("Order", OrderSchema);

import { Router } from "express";
import { Order } from "../models/Order.js";

export const ordersRouter = Router();

/** Live order list for the restaurant dashboard. */
ordersRouter.get("/orders", async (req, res) => {
  const { status, restaurantId } = req.query;
  const filter: Record<string, unknown> = {};
  if (restaurantId) filter.restaurantId = restaurantId;
  filter.status = status ?? { $in: ["confirmed", "accepted"] };

  const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json(orders);
});

/** Restaurant accepts, rejects or cancels an order from the pass. */
ordersRouter.post("/orders/:id/status", async (req, res) => {
  const { status } = req.body as { status: string };
  const allowed = ["accepted", "rejected", "cancelled"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `status must be one of ${allowed}` });
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true },
  );
  if (!order) return res.status(404).json({ error: "not found" });
  res.json(order);
});

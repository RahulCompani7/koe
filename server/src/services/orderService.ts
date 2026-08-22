import type { HydratedDocument } from "mongoose";
import { Order } from "../models/Order.js";

const inr = (n: number) => `₹${n}`;

function findMenuItem(restaurant: any, name: string) {
  const needle = name.trim().toLowerCase();
  return restaurant.menu.find((m: any) => {
    if (!m.available) return false;
    if (m.name.toLowerCase() === needle) return true;
    return (m.aliases ?? []).some((a: string) => a.toLowerCase() === needle);
  });
}

function recalc(order: any) {
  order.total = order.lines.reduce(
    (sum: number, l: any) => sum + l.qty * l.unitPrice,
    0,
  );
}

export async function addItems(
  order: HydratedDocument<any>,
  restaurant: any,
  items: { name: string; qty: number }[],
) {
  const added: string[] = [];
  const missing: string[] = [];

  for (const item of items) {
    const menuItem = findMenuItem(restaurant, item.name);
    if (!menuItem) {
      missing.push(item.name);
      continue;
    }
    const existing = order.lines.find((l: any) => l.name === menuItem.name);
    if (existing) {
      existing.qty += item.qty;
    } else {
      order.lines.push({
        name: menuItem.name,
        qty: item.qty,
        unitPrice: menuItem.price,
      });
    }
    added.push(`${item.qty}× ${menuItem.name}`);
  }

  recalc(order);
  await order.save();

  const parts = [];
  if (added.length) parts.push(`Added: ${added.join(", ")}.`);
  if (missing.length)
    parts.push(`Not on the menu, tell the customer: ${missing.join(", ")}.`);
  parts.push(`Order total is now ${inr(order.total)}.`);
  return parts.join(" ");
}

export async function removeItem(order: HydratedDocument<any>, name: string) {
  const before = order.lines.length;
  order.lines = order.lines.filter(
    (l: any) => l.name.toLowerCase() !== name.trim().toLowerCase(),
  );
  if (order.lines.length === before) return `No line matching "${name}".`;
  recalc(order);
  await order.save();
  return `Removed ${name}. Total is now ${inr(order.total)}.`;
}

export async function setAddress(
  order: HydratedDocument<any>,
  address: string,
  landmark?: string,
) {
  order.address = address;
  if (landmark) order.landmark = landmark;
  order.addressConfirmed = false;
  await order.save();
  return `Address recorded. Read it back to the customer verbatim and ask them to confirm before finalising.`;
}

export async function confirmOrder(order: HydratedDocument<any>) {
  if (!order.lines.length) return "Cannot confirm — the order is empty.";
  if (!order.address) return "Cannot confirm — no delivery address yet.";

  order.status = "confirmed";
  order.addressConfirmed = true;
  recalc(order);
  await order.save();

  const summary = order.lines
    .map((l: any) => `${l.qty}× ${l.name}`)
    .join(", ");
  return `Order confirmed: ${summary}. Total ${inr(order.total)} to ${order.address}. Tell the customer it's confirmed and give them the total.`;
}

export async function cancelOrder(order: HydratedDocument<any>) {
  order.status = "cancelled";
  await order.save();
  return "Order cancelled. Confirm this to the customer.";
}

/** The draft the customer is currently building, created on demand. */
export async function getOrCreateDraft(
  restaurantId: any,
  customerPhone: string,
) {
  const existing = await Order.findOne({
    restaurantId,
    customerPhone,
    status: "draft",
  });
  if (existing) return existing;

  return Order.create({ restaurantId, customerPhone, lines: [] });
}

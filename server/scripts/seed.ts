import "dotenv/config";
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import { Restaurant } from "../src/models/Restaurant.js";

/**
 * Creates one restaurant bound to your WhatsApp test number so the
 * webhook has something to match against. Run: npm run seed
 */
async function seed() {
  await mongoose.connect(env.mongoUri);

  const menu = [
    { name: "Paneer Tikka", price: 280, aliases: ["paneer", "tikka"] },
    { name: "Butter Naan", price: 70, aliases: ["naan"] },
    { name: "Masala Chai", price: 40, aliases: ["chai", "tea"] },
    { name: "Veg Biryani", price: 320, aliases: ["biryani"] },
    { name: "Butter Chicken", price: 380, aliases: ["butter chicken"] },
    { name: "Dosa Set", price: 260, aliases: ["dosa"] },
  ];

  const existing = await Restaurant.findOne({
    whatsappPhoneNumberId: env.whatsapp.phoneNumberId,
  });

  if (existing) {
    existing.menu = menu as never;
    await existing.save();
    console.log("Updated menu for", existing.name, existing._id.toString());
  } else {
    const created = await Restaurant.create({
      name: "Anand Bhavan",
      whatsappPhoneNumberId: env.whatsapp.phoneNumberId,
      deliveryAreas: ["Benson Town", "Frazer Town", "Cox Town"],
      menu,
    });
    console.log("Created restaurant", created._id.toString());
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

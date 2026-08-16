"use client";

import { motion } from "framer-motion";

export default function OrderTicket({ stamped = true }: { stamped?: boolean }) {
  return (
    <div className="relative w-full max-w-sm rounded-2xl border border-sumi/10 bg-kinari p-6 shadow-none dark:border-washi/10 dark:bg-surface">
      <div
        className="mb-4 border-b border-dashed border-sumi/20 pb-3 dark:border-washi/20"
        style={{ backgroundImage: "none" }}
      >
        <p className="font-data text-[11px] uppercase tracking-widest text-nezumi">
          Order · #A241
        </p>
        <p className="font-display text-lg font-semibold text-sumi dark:text-washi">
          Whitefield Kitchen
        </p>
      </div>

      <div className="space-y-2 font-body text-sm text-sumi dark:text-washi">
        <div className="flex justify-between">
          <span>2× Paneer Tikka</span>
          <span className="font-data">₹560</span>
        </div>
        <div className="flex justify-between">
          <span>1× Butter Naan</span>
          <span className="font-data">₹70</span>
        </div>
        <div className="flex justify-between text-nezumi">
          <span>Platform commission</span>
          <span className="font-data">−₹0</span>
        </div>
      </div>

      <div className="mt-4 border-t border-sumi/10 pt-3 text-xs text-nezumi dark:border-washi/10">
        Whitefield Main Road, near City Hospital
      </div>

      {stamped && (
        <motion.div
          initial={{ opacity: 0, rotate: -26, scale: 1.9 }}
          whileInView={{ opacity: 1, rotate: -9, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="absolute -right-3 -top-3 rounded-full border-2 border-matcha px-3 py-1 font-data text-[11px] font-medium uppercase tracking-wider text-matcha"
        >
          Confirmed
        </motion.div>
      )}
    </div>
  );
}

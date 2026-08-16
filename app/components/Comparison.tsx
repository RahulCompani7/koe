"use client";

import { motion } from "framer-motion";

const ROWS = [
  { label: "Commission per order", koe: "₹0", them: "18–30%" },
  { label: "Owns the customer relationship", koe: "You do", them: "The app does" },
  { label: "App required to order", koe: "No — call or WhatsApp", them: "Yes" },
  { label: "Setup time", koe: "Same day", them: "Weeks of onboarding" },
];

export default function Comparison() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 sm:px-8">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-3 font-data text-xs uppercase tracking-widest text-nezumi"
      >
        Why it’s different
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mb-16 max-w-xl font-display text-3xl font-semibold tracking-tight text-sumi sm:text-4xl dark:text-washi"
      >
        Not another 30% off the top.
      </motion.h2>

      <div className="overflow-hidden rounded-2xl border border-sumi/10 dark:border-washi/10">
        <div className="grid grid-cols-3 border-b border-sumi/10 bg-sumi/[0.03] font-data text-xs uppercase tracking-wider text-nezumi dark:border-washi/10 dark:bg-washi/[0.03]">
          <div className="px-5 py-3">&nbsp;</div>
          <div className="px-5 py-3 text-sango">With Koe</div>
          <div className="px-5 py-3">With aggregators</div>
        </div>
        {ROWS.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="grid grid-cols-3 border-b border-sumi/8 last:border-b-0 dark:border-washi/8"
          >
            <div className="px-5 py-4 font-body text-sm text-nezumi">{r.label}</div>
            <div className="bg-kinari px-5 py-4 font-body text-sm font-medium text-sumi dark:bg-surface dark:text-washi">
              {r.koe}
            </div>
            <div className="px-5 py-4 font-body text-sm text-nezumi">{r.them}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

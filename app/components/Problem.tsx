"use client";

import { motion } from "framer-motion";

export default function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-28 sm:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-3 font-data text-xs uppercase tracking-widest text-nezumi"
          >
            The problem
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-5xl font-semibold leading-none tracking-tight text-sango sm:text-6xl"
          >
            Up to 30%
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-4 max-w-md font-body text-lg text-nezumi"
          >
            of every aggregator order goes out before you see a rupee. Koe
            routes the order — and the relationship — straight to you.
          </motion.p>
        </div>

        <div className="flex flex-col justify-center gap-6 lg:col-span-6">
          <BarRow label="Order via Koe" percent={100} color="var(--matcha)" delay={0.1} />
          <BarRow label="Order via aggregator" percent={70} color="var(--nezumi)" delay={0.25} />
        </div>
      </div>
    </section>
  );
}

function BarRow({
  label,
  percent,
  color,
  delay,
}: {
  label: string;
  percent: number;
  color: string;
  delay: number;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between font-data text-xs uppercase tracking-wider text-nezumi">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-sumi/8 dark:bg-washi/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

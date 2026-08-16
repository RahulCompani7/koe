"use client";

import { motion, useMotionValue, MotionValue } from "framer-motion";
import { useRef } from "react";

const CARDS = [
  {
    title: "Gets the address right",
    body: "Confirms unclear addresses back to the customer before finalizing the order — no guessing.",
  },
  {
    title: "Knows when to hand off",
    body: "If it can't understand the caller, it transfers to your staff instead of pretending it did.",
  },
  {
    title: "Orders aren't final until you say so",
    body: "Customers can cancel or update with a simple reply, no calling back required.",
  },
];

export default function Reliability() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-6 py-28 sm:px-8">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-3 font-data text-xs uppercase tracking-widest text-nezumi"
      >
        Reliability
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mb-16 max-w-xl font-display text-3xl font-semibold tracking-tight text-sumi sm:text-4xl dark:text-washi"
      >
        Real calls are messy. Koe is built for that.
      </motion.h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {CARDS.map((c, i) => (
          <TiltCard key={c.title} delay={i * 0.08}>
            <div className="mb-4 border-b border-dashed border-sumi/15 pb-3 dark:border-washi/15">
              <p className="font-data text-[11px] uppercase tracking-widest text-nezumi">
                {String(i + 1).padStart(2, "0")}
              </p>
            </div>
            <h3 className="font-display text-xl font-semibold text-sumi dark:text-washi">
              {c.title}
            </h3>
            <p className="mt-2 font-body text-sm text-nezumi">{c.body}</p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

function TiltCard({ children, delay }: { children: React.ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  }

  function onMouseLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX: rx as MotionValue<number>,
        rotateY: ry as MotionValue<number>,
        transformPerspective: 800,
      }}
      className="rounded-2xl border border-sumi/10 bg-kinari p-6 dark:border-washi/10 dark:bg-surface"
    >
      {children}
    </motion.div>
  );
}

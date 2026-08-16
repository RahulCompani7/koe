"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Rings",
    body: "Customer calls or messages your Koe number. Nobody's hands are free — it doesn't matter.",
  },
  {
    n: "02",
    title: "Listens",
    body: "The agent takes the order and reads the address back to confirm it before moving on.",
  },
  {
    n: "03",
    title: "Confirms",
    body: "You see it instantly on your dashboard — no missed calls, no scribbled notes.",
  },
  {
    n: "04",
    title: "Delivers",
    body: "The customer gets a confirmation with the full order and delivery details.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-28 sm:px-8">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-3 font-data text-xs uppercase tracking-widest text-nezumi"
      >
        How it works
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mb-16 max-w-xl font-display text-3xl font-semibold tracking-tight text-sumi sm:text-4xl dark:text-washi"
      >
        Four steps, no app download.
      </motion.h2>

      <div className="relative">
        <div className="absolute left-[19px] top-2 hidden h-[calc(100%-16px)] w-px bg-sumi/10 sm:block dark:bg-washi/10" />
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "top" }}
          className="absolute left-[19px] top-2 hidden h-[calc(100%-16px)] w-px bg-sango sm:block"
        />

        <div className="space-y-12 sm:space-y-16">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative flex gap-6 pl-0 sm:pl-12"
            >
              <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-full border border-sango/40 bg-washi font-data text-xs text-sango sm:flex dark:bg-yoru">
                {s.n}
              </div>
              <div>
                <p className="mb-1 font-data text-xs uppercase tracking-wider text-nezumi sm:hidden">
                  {s.n}
                </p>
                <h3 className="font-display text-2xl font-semibold text-sumi dark:text-washi">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-md font-body text-nezumi">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

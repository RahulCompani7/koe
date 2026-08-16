"use client";

import { motion } from "framer-motion";

export default function ClosingCTA() {
  return (
    <section
      id="early-access"
      className="relative overflow-hidden bg-sumi py-28 dark:bg-yoru"
    >
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center gap-2 opacity-[0.06]">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            style={{
              width: 6,
              height: `${20 + (i % 7) * 12}%`,
              background: "var(--sango)",
              borderRadius: 6,
              display: "inline-block",
              animation: `koe-wave ${1.4 + (i % 5) * 0.2}s ease-in-out ${i * 0.05}s infinite`,
              transformOrigin: "bottom",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl font-semibold leading-tight tracking-tight text-washi sm:text-5xl"
        >
          Ready for your customers to just... call?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-4 max-w-md font-body text-washi/70"
        >
          We’re onboarding a small first group of restaurants. Leave your
          details and we’ll reach out to set your number up.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-full border border-washi/25 bg-transparent px-5 py-3 font-body text-sm text-washi placeholder:text-washi/40 focus:border-sango focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Phone number"
            className="w-full rounded-full border border-washi/25 bg-transparent px-5 py-3 font-body text-sm text-washi placeholder:text-washi/40 focus:border-sango focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-sango px-6 py-3 font-body text-sm font-medium text-washi transition-transform hover:scale-[1.03]"
          >
            Request access
          </button>
        </motion.form>
      </div>
    </section>
  );
}

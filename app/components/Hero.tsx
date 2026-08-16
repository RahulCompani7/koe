"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import OrderTicket from "./OrderTicket";

const HEADLINE = "Every call, answered. Every order, yours.";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const word = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const BARS = Array.from({ length: 28 }, (_, i) => {
  const mid = 14;
  const dist = Math.abs(i - mid);
  return Math.max(0.25, 1 - dist * 0.06);
});

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const waveOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 1, 0]);
  const waveScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.85]);
  const ticketOpacity = useTransform(scrollYProgress, [0.45, 0.85], [0, 1]);
  const ticketY = useTransform(scrollYProgress, [0.45, 0.85], [24, 0]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-40 pb-28 sm:pt-48">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-display text-[40px] font-semibold leading-[1.05] tracking-tight text-sumi sm:text-[56px] lg:text-[72px] dark:text-washi"
          >
            {HEADLINE.split(" ").map((w, i) => (
              <motion.span key={i} variants={word} className="mr-[0.28em] inline-block">
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md font-body text-lg text-nezumi"
          >
            Koe answers the phone and WhatsApp, takes the order correctly, and
            drops it on your counter — so you keep the customer, and the
            margin the apps used to take.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#early-access"
              className="rounded-full bg-sango px-6 py-3 font-body text-sm font-medium text-washi transition-transform hover:scale-[1.03]"
            >
              Get early access
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-sumi/20 px-6 py-3 font-body text-sm font-medium text-sumi transition-colors hover:bg-sumi/5 dark:border-washi/25 dark:text-washi dark:hover:bg-washi/10"
            >
              See how it works ↓
            </a>
          </motion.div>
        </div>

        <div className="relative flex h-[320px] items-center justify-center lg:col-span-5">
          <motion.div
            style={{ opacity: waveOpacity, scale: waveScale }}
            className="absolute flex items-end justify-center"
          >
            <div className="flex h-40 items-end gap-[5px]">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  style={{
                    width: 5,
                    height: "100%",
                    borderRadius: 5,
                    background: "var(--sango)",
                    transformOrigin: "bottom",
                    transform: `scaleY(${h})`,
                    display: "inline-block",
                    animation: `koe-wave ${1 + (i % 4) * 0.15}s ease-in-out ${i * 0.045}s infinite`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div style={{ opacity: ticketOpacity, y: ticketY }} className="absolute">
            <OrderTicket />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

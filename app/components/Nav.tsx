"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Waveform from "./Waveform";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-sumi/8 bg-washi/85 backdrop-blur-md dark:border-washi/10 dark:bg-yoru/85"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-1 font-display text-xl font-semibold tracking-tight">
          <span>k</span>
          <span className="relative -mx-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-sango/40">
            <Waveform size="sm" className="!h-3" />
          </span>
          <span>e</span>
        </a>

        <nav className="hidden items-center gap-8 font-body text-sm text-nezumi sm:flex">
          <a href="#how-it-works" className="transition-colors hover:text-sumi dark:hover:text-washi">
            How it works
          </a>
          <a href="#why" className="transition-colors hover:text-sumi dark:hover:text-washi">
            Why Koe
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#early-access"
            className="rounded-full bg-sango px-4 py-2 font-body text-sm font-medium text-washi transition-transform hover:scale-[1.03]"
          >
            Talk to us
          </a>
        </div>
      </div>
    </motion.header>
  );
}

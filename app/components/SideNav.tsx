"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Wordmark from "./Wordmark";
import NavIcon from "./NavIcon";

const LINKS: [string, string][] = [
  ["night", "Night"],
  ["cost", "Cost"],
  ["calc", "Numbers"],
  ["how", "How"],
  ["trust", "Trust"],
  ["built", "Built"],
  ["cta", "Start"],
];

export default function SideNav() {
  const [clock, setClock] = useState("20:41");
  const [active, setActive] = useState("night");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tickClock = () => {
      const d = new Date();
      setClock(
        `${String(d.getHours()).padStart(2, "0")}:${String(
          d.getMinutes(),
        ).padStart(2, "0")}`,
      );
    };
    tickClock();
    const clockInt = window.setInterval(tickClock, 20000);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -45%" },
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(Math.min(100, (window.scrollY / max) * 100));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearInterval(clockInt);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("koe-theme", next);
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
  }

  return (
    <nav className="koe-side" aria-label="Sections">
      <span
        className="koe-progress"
        style={{ "--p": `${progress}%` } as CSSProperties}
        aria-hidden="true"
      />

      <a href="#top" aria-label="Koe home" className="koe-brand">
        <Wordmark size={26} />
      </a>

      <div className="koe-status">
        <span className="koe-live-dot" aria-hidden="true" />
        <span suppressHydrationWarning>{clock}</span>
      </div>

      <div className="koe-items">
        {LINKS.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="koe-navlink"
            data-active={active === id}
          >
            <NavIcon name={id} />
            <span className="koe-navlabel">{label}</span>
          </a>
        ))}
      </div>

      <div className="koe-tail">
        <button
          onClick={toggleTheme}
          aria-label="Toggle light or dark theme"
          className="koe-round-btn"
        >
          <span className="koe-icon-moon">☾</span>
          <span className="koe-icon-sun">☀</span>
        </button>
        <a
          href="#cta"
          aria-label="Request early access"
          className="koe-round-btn koe-round-btn--accent"
        >
          ↗
        </a>
      </div>
    </nav>
  );
}

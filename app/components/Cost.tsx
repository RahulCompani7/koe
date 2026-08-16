"use client";

import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import { mono, display, WRAP, EASE } from "./tokens";

const ITEMS: [string, string, string][] = [
  [
    "02",
    "Your best hour is your worst hour to answer",
    "Calls spike exactly when the pass is full. The busier you are, the more orders you drop.",
  ],
  [
    "03",
    "A wrong address costs the whole order",
    "Half-heard flat numbers turn into callbacks, cold food and refunds you eat.",
  ],
  [
    "04",
    "Regulars start from scratch every time",
    "The couple who order the same thing every Thursday re-explain it every Thursday.",
  ],
  [
    "05",
    "Orders arrive after you’ve locked up",
    "Late calls and next-day bookings go unanswered, or to whoever answered first.",
  ],
  [
    "06",
    "You don’t own a single customer",
    "The app has their number, their history and their attention. You have a kitchen.",
  ],
];

function Bar({
  label,
  value,
  width,
  color,
  delay,
}: {
  label: string;
  value: string;
  width: number;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            el.style.width = `${width}%`;
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "-60px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [width]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          ...mono,
          color: "var(--nezumi)",
          marginBottom: 8,
        }}
      >
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div
        style={{
          height: 10,
          borderRadius: 6,
          background: "var(--kinari)",
          overflow: "hidden",
        }}
      >
        <div
          ref={ref}
          style={{
            height: "100%",
            width: 0,
            background: color,
            borderRadius: 6,
            transition: `width 1.1s ${EASE} ${delay}s`,
          }}
        />
      </div>
    </div>
  );
}

export default function Cost() {
  return (
    <section
      id="cost"
      style={{
        ...WRAP,
        padding: "clamp(80px,10vw,110px) 28px clamp(90px,12vw,150px)",
      }}
    >
      <Reveal
        style={{
          ...mono,
          fontSize: 13,
          color: "var(--nezumi)",
          marginBottom: 44,
        }}
      >
        What it actually costs you
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "28px 24px",
        }}
      >
        <Reveal
          style={{
            gridColumn: "1/-1",
            borderTop: "2px solid var(--sango)",
            paddingTop: 22,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 32,
            alignItems: "start",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--f-mono)",
                fontSize: 13,
                color: "var(--nezumi)",
                marginBottom: 14,
              }}
            >
              01
            </div>
            <div
              style={{
                ...display,
                fontSize: "clamp(40px,5.4vw,72px)",
                lineHeight: 1,
                color: "var(--sango)",
                marginBottom: 14,
              }}
            >
              Up to 30%
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 18,
                color: "var(--nezumi)",
                maxWidth: "26em",
              }}
            >
              of every aggregator order goes out before you see a rupee — on
              food you cooked, in a kitchen you pay rent on.
            </p>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: 18 }}
          >
            <Bar
              label="₹670 order via Koe"
              value="₹670 to you"
              width={100}
              color="var(--matcha)"
              delay={0}
            />
            <Bar
              label="₹670 order via app"
              value="₹469 to you"
              width={70}
              color="var(--nezumi)"
              delay={0.12}
            />
          </div>
        </Reveal>

        {ITEMS.map(([n, title, body]) => (
          <Reveal
            key={n}
            style={{ borderTop: "1px solid var(--line)", paddingTop: 22 }}
          >
            <div
              style={{
                fontFamily: "var(--f-mono)",
                fontSize: 13,
                color: "var(--nezumi)",
                marginBottom: 14,
              }}
            >
              {n}
            </div>
            <h3
              style={{
                ...display,
                fontSize: 26,
                margin: "0 0 10px",
                color: "var(--sumi)",
                lineHeight: 1.15,
              }}
            >
              {title}
            </h3>
            <p style={{ margin: 0, fontSize: 17, color: "var(--nezumi)" }}>
              {body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

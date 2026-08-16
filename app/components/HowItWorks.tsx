"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { mono, display, WRAP, EASE } from "./tokens";

const STEPS: [string, string, string, "wave" | "fast" | "solid" | "rise"][] = [
  [
    "01 · Rings",
    "Customer calls or messages the number on your board",
    "The same number on your signage, Google listing and bills — over a call or on WhatsApp. Koe answers on the first ring.",
    "wave",
  ],
  [
    "02 · Listens",
    "Takes the order off your live menu",
    "Knows what’s 86’d tonight, suggests the usual to a returning number, and reads the address back before finalising.",
    "fast",
  ],
  [
    "03 · Confirms",
    "Prints to the pass, not to a notepad",
    "The ticket appears on the dashboard and your printer in the same format your kitchen already reads.",
    "solid",
  ],
  [
    "04 · Keeps",
    "The customer stays yours",
    "Name, number, order history and address land in your list — not somebody else’s marketplace.",
    "rise",
  ],
];

const ORDERS: [string, string, string, number, string][] = [
  ["20:14", "Rohit K.", "2× Paneer Tikka · 1× Naan", 670, "Delivery · Benson Town"],
  ["20:26", "Meera S.", "1× Thali · 2× Filter Coffee", 430, "Pickup · 20:50"],
  ["20:39", "Faisal A.", "3× Biryani · 1× Raita", 1120, "Delivery · Frazer Town"],
  ["20:51", "Divya R.", "The usual — 1× Dosa Set", 260, "Repeat customer"],
  ["21:07", "Table of 6", "Pre-order · 21:45 seating", 2480, "Dine-in"],
  ["21:19", "Arun P.", "2× Butter Chicken · 4× Roti", 890, "Delivery · Cox Town"],
];

function StepIcon({ kind }: { kind: "wave" | "fast" | "solid" | "rise" }) {
  const spec: [number, string, string][] =
    kind === "wave"
      ? [
          [8, "var(--sango)", "koewave 1.4s ease-in-out 0s infinite"],
          [16, "var(--sango)", "koewave 1.4s ease-in-out .1s infinite"],
          [8, "var(--sango)", "koewave 1.4s ease-in-out .2s infinite"],
        ]
      : kind === "fast"
        ? [
            [14, "var(--sango)", "koewave .8s ease-in-out 0s infinite"],
            [22, "var(--sango)", "koewave .8s ease-in-out .08s infinite"],
            [12, "var(--sango)", "koewave .8s ease-in-out .16s infinite"],
          ]
        : kind === "solid"
          ? [
              [16, "var(--matcha)", "none"],
              [16, "var(--matcha)", "none"],
              [16, "var(--matcha)", "none"],
            ]
          : [
              [6, "var(--sango)", "none"],
              [10, "var(--sango)", "none"],
              [20, "var(--sango)", "none"],
            ];

  return (
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "var(--washi)",
        border: "1px solid var(--line)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2.5,
        zIndex: 1,
      }}
    >
      {spec.map(([h, bg, anim], i) => (
        <i
          key={i}
          style={{
            width: 3,
            height: h,
            borderRadius: 2,
            background: bg,
            animation: anim,
          }}
        />
      ))}
    </div>
  );
}

export default function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const [feed, setFeed] = useState<typeof ORDERS>([]);
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const prog = progRef.current;
    if (!track || !prog) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            prog.style.height = "100%";
            io.disconnect();
          }
        }),
      { rootMargin: "-120px 0px -160px" },
    );
    io.observe(track);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;
    let i = 0;
    let timer: number;
    const push = () => {
      const order = ORDERS[i % ORDERS.length];
      i++;
      setCount((c) => c + 1);
      setValue((v) => v + order[3]);
      setFeed((prev) => [order, ...prev].slice(0, 4));
      timer = window.setTimeout(push, 2600);
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            push();
            io.disconnect();
          }
        }),
      { rootMargin: "-100px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="how"
      style={{
        background: "var(--kinari)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        style={{
          ...WRAP,
          padding: "clamp(90px,12vw,150px) 28px",
          display: "flex",
          flexWrap: "wrap",
          gap: 56,
          alignItems: "flex-start",
        }}
      >
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <Reveal
            style={{
              ...mono,
              fontSize: 13,
              color: "var(--nezumi)",
              marginBottom: 24,
            }}
          >
            How it works
          </Reveal>
          <Reveal
            style={{
              ...display,
              fontSize: "clamp(28px,3.8vw,46px)",
              lineHeight: 1.08,
              margin: "0 0 56px",
              color: "var(--sumi)",
              maxWidth: "14em",
            }}
          >
            Point your existing number at Koe. Nothing else changes.
          </Reveal>

          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 52,
            }}
          >
            <div
              ref={trackRef}
              style={{
                position: "absolute",
                left: 23,
                top: 14,
                bottom: 14,
                width: 1,
                background: "var(--line)",
              }}
            >
              <div
                ref={progRef}
                style={{
                  position: "absolute",
                  inset: 0,
                  height: 0,
                  background: "var(--sango)",
                  transition: `height 1.6s ${EASE}`,
                }}
              />
            </div>

            {STEPS.map(([label, title, body, kind]) => (
              <Reveal
                key={label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "48px 1fr",
                  gap: 26,
                  alignItems: "start",
                }}
              >
                <StepIcon kind={kind} />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--f-mono)",
                      fontSize: 13,
                      letterSpacing: ".05em",
                      color: "var(--nezumi)",
                      marginBottom: 6,
                    }}
                  >
                    {label}
                  </div>
                  <h3
                    style={{
                      ...display,
                      fontSize: 26,
                      margin: "0 0 6px",
                      color: "var(--sumi)",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 17,
                      color: "var(--nezumi)",
                      maxWidth: "30em",
                    }}
                  >
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div
          className="koe-dash-sticky"
          style={{
            flex: "1 1 400px",
            minWidth: 0,
            position: "sticky",
            top: 88,
          }}
        >
          <div
            style={{
              border: "1px solid var(--line)",
              borderRadius: 18,
              background: "var(--washi)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 20px",
                borderBottom: "1px solid var(--line)",
                ...mono,
                color: "var(--nezumi)",
              }}
            >
              <span>Koe dashboard · tonight</span>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "var(--matcha)",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--matcha)",
                  }}
                />
                Live
              </span>
            </div>

            <div style={{ display: "flex", borderBottom: "1px solid var(--line)" }}>
              {[
                ["Answered", String(count), "var(--sumi)"],
                ["Missed", "0", "var(--matcha)"],
                ["Direct sales", `₹${value.toLocaleString("en-IN")}`, "var(--sumi)"],
              ].map(([label, v, color], i) => (
                <div
                  key={label}
                  style={{
                    flex: 1,
                    padding: "18px 20px",
                    borderRight: i < 2 ? "1px solid var(--line)" : undefined,
                  }}
                >
                  <div
                    style={{ ...mono, color: "var(--nezumi)", marginBottom: 6 }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: 28,
                      color,
                    }}
                  >
                    {v}
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={feedRef}
              style={{
                padding: "16px 20px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                minHeight: 392,
              }}
            >
              {feed.map(([time, name, items, amt, note], i) => (
                <div
                  key={`${time}-${i}-${count}`}
                  style={{
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                    padding: "14px 16px",
                    background: "var(--kinari)",
                    animation: `koeline .4s ${EASE} forwards`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      ...mono,
                      color: "var(--nezumi)",
                      marginBottom: 8,
                    }}
                  >
                    <span>
                      {time} · {name}
                    </span>
                    <span style={{ color: "var(--matcha)" }}>Confirmed</span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--f-mono)",
                      fontSize: 14,
                      color: "var(--sumi)",
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <span>{items}</span>
                    <span>₹{amt}</span>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--nezumi)",
                      marginTop: 6,
                    }}
                  >
                    {note}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 14, ...mono, color: "var(--nezumi)" }}>
            Simulated feed · not a real service
          </div>
        </div>
      </div>
    </section>
  );
}

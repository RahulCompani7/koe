"use client";

import { useEffect, useRef, useState } from "react";
import { mono, display, WRAP, EASE } from "./tokens";

const HEAD_1 = ["The", "phone", "rings", "mid-rush."];
const HEAD_2 = ["Koe", "picks", "up."];

const SCRIPT: [string, string][] = [
  ["them", "Hi — is this Anand Bhavan?"],
  ["koe", "It is. What can I get you tonight?"],
  ["them", "Two paneer tikka, one butter naan…"],
  ["koe", "Got it. Anything to drink?"],
  ["them", "One masala chai. Delivery to 14/2 Nandi Durga."],
  ["koe", "14 slash 2, Nandi Durga Road — opposite the temple?"],
  ["them", "Yes, that one."],
  ["koe", "Confirmed. ₹670, about 25 minutes."],
];

const BARS = [
  18, 38, 60, 26, 72, 44, 22, 66, 80, 40, 20, 54, 76, 32, 84, 42, 18, 58, 70,
  28, 50, 78, 34, 64, 22, 48, 74, 26,
];

const STATS: [string, string][] = [
  ["Answers in", "1 ring"],
  ["Works on", "Your number"],
  ["Commission", "₹0"],
];

export default function Hero() {
  const stickRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<HTMLDivElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);
  const pRef = useRef(0);

  const [answered, setAnswered] = useState(false);
  const [lines, setLines] = useState<[string, string][]>([]);
  const [secs, setSecs] = useState(12);

  useEffect(() => {
    let stamped = false;
    const onScroll = () => {
      const stick = stickRef.current;
      if (!stick) return;
      const r = stick.getBoundingClientRect();
      const range = Math.max(1, stick.offsetHeight - 500);
      const p = Math.max(0, Math.min(1, (110 - r.top) / range));
      pRef.current = p;

      if (barsRef.current) {
        barsRef.current.style.transform = `scaleY(${1 - 0.94 * Math.min(1, p * 1.6)})`;
        barsRef.current.style.opacity = String(Math.max(0, 1 - p * 2.1));
      }
      if (callRef.current) {
        callRef.current.style.opacity = String(Math.max(0, 1 - p * 2.4));
        callRef.current.style.transform = `translateY(${-18 * p}px)`;
      }
      if (ticketRef.current) {
        const t = Math.max(0, Math.min(1, (p - 0.42) / 0.34));
        ticketRef.current.style.opacity = String(t);
        ticketRef.current.style.transform = `translateY(${18 - 18 * t}px)`;
        if (t > 0.82 && !stamped && stampRef.current) {
          stamped = true;
          stampRef.current.style.animation = `koestamp .55s ${EASE} forwards`;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setAnswered(true), 5200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!answered) return;
    let i = 0;
    let timer: number;
    const add = () => {
      if (pRef.current > 0.5) {
        timer = window.setTimeout(add, 1800);
        return;
      }
      if (i >= SCRIPT.length) {
        i = 0;
        setLines([]);
        setSecs(12);
        timer = window.setTimeout(add, 900);
        return;
      }
      const next = SCRIPT[i++];
      setLines((prev) => [...prev, next].slice(-4));
      setSecs((s) => s + 4);
      timer = window.setTimeout(add, 1700);
    };
    add();
    return () => window.clearTimeout(timer);
  }, [answered]);

  return (
    <>
      <header
        id="top"
        style={{
          ...WRAP,
          padding: "clamp(68px,6vw,96px) 28px 0",
          display: "flex",
          flexWrap: "wrap",
          gap: 56,
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            flex: "1 1 420px",
            minWidth: 0,
            paddingBottom: "clamp(60px,8vw,120px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              ...mono,
              fontSize: 13,
              color: "var(--nezumi)",
              marginBottom: 26,
              opacity: 0,
              animation: `koeup .5s ${EASE} .02s forwards`,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--sango)",
                animation: "koering 1.4s ease-in-out infinite",
              }}
            />
            Friday, 20:41 — line busy
            <span
              style={{
                border: "1px solid var(--line)",
                borderRadius: 999,
                padding: "3px 10px",
                color: "var(--sango)",
                marginLeft: 4,
              }}
            >
              Prototype
            </span>
          </div>

          <h1
            style={{
              ...display,
              fontSize: "clamp(40px,6.6vw,92px)",
              lineHeight: 1,
              letterSpacing: "-.025em",
              margin: "0 0 30px",
              color: "var(--sumi)",
            }}
          >
            {HEAD_1.map((w, i) => (
              <span
                key={w}
                style={{
                  display: "inline-block",
                  opacity: 0,
                  animation: `koeup .4s ${EASE} ${0.05 + i * 0.04}s forwards`,
                }}
              >
                {w}&nbsp;
              </span>
            ))}
            <br />
            {HEAD_2.map((w, i) => (
              <span
                key={w}
                style={{
                  display: "inline-block",
                  opacity: 0,
                  color: "var(--sango)",
                  animation: `koeup .4s ${EASE} ${0.21 + i * 0.04}s forwards`,
                }}
              >
                {w}&nbsp;
              </span>
            ))}
          </h1>

          <p
            style={{
              fontSize: 21,
              color: "var(--nezumi)",
              maxWidth: "31em",
              margin: "0 0 40px",
              textWrap: "pretty",
              opacity: 0,
              animation: `koeup .5s ${EASE} .36s forwards`,
            }}
          >
            Every unanswered call is a table you already had. Koe is the AI
            voice agent that answers your phone and WhatsApp, takes the order
            correctly, and drops it on your counter — so you keep the customer,
            and the margin the apps used to take.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              opacity: 0,
              animation: `koeup .5s ${EASE} .44s forwards`,
            }}
          >
            <a
              href="#cta"
              className="koe-btn-primary"
              style={{
                background: "var(--sango)",
                color: "#FFF8F0",
                padding: "16px 32px",
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 500,
              }}
            >
              Start with Koe
            </a>
            <a
              href="#night"
              className="koe-btn-ghost"
              style={{
                border: "1px solid var(--line)",
                color: "var(--sumi)",
                padding: "16px 32px",
                borderRadius: 999,
                fontSize: 17,
              }}
            >
              Watch one dinner service ↓
            </a>
          </div>

          <div
            className="koe-stats"
            style={{
              marginTop: 56,
              display: "flex",
              alignItems: "stretch",
              borderTop: "1px solid var(--line)",
              fontFamily: "var(--f-mono)",
              opacity: 0,
              animation: `koeup .5s ${EASE} .52s forwards`,
            }}
          >
            {STATS.map(([label, value], i) => (
              <div
                key={label}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding:
                    i === 0
                      ? "22px 22px 22px 0"
                      : i === 2
                        ? "22px 0 22px 22px"
                        : "22px",
                  borderRight: i < 2 ? "1px solid var(--line)" : undefined,
                }}
              >
                <div
                  style={{
                    ...mono,
                    fontSize: 13,
                    color: "var(--nezumi)",
                    marginBottom: 8,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--f-display)",
                    fontSize: "clamp(22px,2vw,28px)",
                    lineHeight: 1.15,
                    color: "var(--sumi)",
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div ref={stickRef} className="koe-stick">
          <div className="koe-sticky-card">
            <div
              style={{
                position: "relative",
                height: 420,
                border: "1px solid var(--line)",
                borderRadius: 18,
                background: "var(--kinari)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  borderBottom: "1px dashed var(--line)",
                  ...mono,
                  color: "var(--nezumi)",
                }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: "var(--sango)",
                      animation: "koering 1.4s ease-in-out infinite",
                    }}
                  />
                  Live call · +91 98••• ••210
                </span>
                <span suppressHydrationWarning>
                  00:{String(secs % 60).padStart(2, "0")}
                </span>
              </div>

              <div
                ref={callRef}
                style={{
                  position: "absolute",
                  top: 52,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: "18px 20px 96px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  overflow: "hidden",
                  willChange: "opacity,transform",
                }}
              >
                {lines.map(([who, text], i) => (
                  <div
                    key={`${i}-${text}`}
                    style={{
                      animation: `koeline .35s ${EASE} forwards`,
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      maxWidth: "92%",
                      alignSelf: who === "koe" ? "flex-end" : undefined,
                      flexDirection: who === "koe" ? "row-reverse" : "row",
                      textAlign: who === "koe" ? "right" : "left",
                    }}
                  >
                    <span
                      style={{
                        ...mono,
                        fontSize: 11,
                        paddingTop: 4,
                        flex: "none",
                        color: who === "koe" ? "var(--sango)" : "var(--nezumi)",
                      }}
                    >
                      {who === "koe" ? "Koe" : "Caller"}
                    </span>
                    <span
                      style={{
                        fontSize: 15,
                        lineHeight: 1.45,
                        color: who === "koe" ? "var(--sumi)" : "var(--nezumi)",
                        borderRight:
                          who === "koe" ? "2px solid var(--sango)" : undefined,
                        borderLeft:
                          who === "koe" ? undefined : "2px solid var(--line)",
                        padding: "0 10px",
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              <div
                ref={barsRef}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 88,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 5,
                  transformOrigin: "bottom",
                  willChange: "transform,opacity",
                }}
              >
                {BARS.map((h, i) => (
                  <i
                    key={i}
                    style={{
                      width: 4,
                      height: h,
                      borderRadius: 3,
                      background: "var(--sango)",
                      animation: `koewave 1.1s ease-in-out ${i * 0.05}s infinite`,
                    }}
                  />
                ))}
              </div>

              {!answered && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 5,
                    background: "var(--kinari)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 20,
                    transition: "opacity .45s ease",
                  }}
                >
                  <div
                    style={{
                      ...mono,
                      color: "var(--nezumi)",
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: "var(--sango)",
                        animation: "koering 1.2s ease-in-out infinite",
                      }}
                    />
                    Incoming · +91 98••• ••210
                  </div>
                  <button
                    onClick={() => setAnswered(true)}
                    style={{
                      width: 104,
                      height: 104,
                      borderRadius: "50%",
                      background: "var(--sango)",
                      color: "#FFF8F0",
                      border: "none",
                      cursor: "pointer",
                      ...mono,
                      letterSpacing: ".1em",
                      animation: "koepulse 1.7s ease-out infinite",
                    }}
                  >
                    Answer
                  </button>
                  <div
                    style={{
                      ...mono,
                      color: "var(--nezumi)",
                      textAlign: "center",
                      maxWidth: "16em",
                      lineHeight: 1.6,
                    }}
                  >
                    Press it — or wait, and Koe picks up for you
                  </div>
                </div>
              )}

              <div
                ref={ticketRef}
                style={{
                  position: "absolute",
                  inset: 0,
                  padding: "52px 26px 24px",
                  opacity: 0,
                  transform: "translateY(18px)",
                  willChange: "opacity,transform",
                  background: "var(--kinari)",
                }}
              >
                <div
                  style={{
                    ...mono,
                    color: "var(--nezumi)",
                    display: "flex",
                    justifyContent: "space-between",
                    paddingBottom: 14,
                    borderBottom: "1px dashed var(--line)",
                  }}
                >
                  <span>Order #2214 · Pickup 20:58</span>
                  <span>Koe</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 11,
                    fontFamily: "var(--f-mono)",
                    fontSize: 15,
                    color: "var(--sumi)",
                    paddingTop: 16,
                  }}
                >
                  {[
                    ["2× Paneer Tikka", "₹560"],
                    ["1× Butter Naan", "₹70"],
                    ["1× Masala Chai", "₹40"],
                  ].map(([a, b]) => (
                    <div
                      key={a}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>{a}</span>
                      <span>{b}</span>
                    </div>
                  ))}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderTop: "1px dashed var(--line)",
                      paddingTop: 11,
                    }}
                  >
                    <span>Total</span>
                    <span>₹670</span>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--nezumi)",
                      lineHeight: 1.5,
                      paddingTop: 6,
                    }}
                  >
                    Rohit K. · +91 98••• ••210
                    <br />
                    14/2 Nandi Durga Rd, Benson Town 560046
                    <br />
                    <span style={{ color: "var(--matcha)" }}>
                      Address confirmed on call
                    </span>
                  </div>
                </div>
                <div
                  ref={stampRef}
                  style={{
                    position: "absolute",
                    right: 26,
                    bottom: 24,
                    opacity: 0,
                    border: "2px solid var(--sango)",
                    color: "var(--sango)",
                    borderRadius: 999,
                    padding: "10px 18px",
                    ...mono,
                    letterSpacing: ".14em",
                  }}
                >
                  Confirmed
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                ...mono,
                color: "var(--nezumi)",
                textAlign: "right",
              }}
            >
              Simulated call · scroll to see the ticket
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { mono, display, WRAP } from "./tokens";

const TIMES = ["20:14", "20:31", "20:52", "21:11", "23:04"];

const STEPS: [string, string, string, string][] = [
  [
    "Rings through the plating window. Nobody’s hands are free.",
    "₹0 · number not saved",
    "Answered on the first ring. The kitchen never stops.",
    "₹670 · Rohit K. saved to your list",
  ],
  [
    "Four WhatsApp orders unread across two staff phones. One gets made twice.",
    "₹430 · one order cooked free",
    "Calls and WhatsApp in one queue, one format, no duplicates.",
    "₹430 · Meera S. · pickup 20:50",
  ],
  [
    "Rider can’t find the flat. Two callbacks, cold food, refund requested.",
    "−₹1,120 · refunded",
    "Address read back and confirmed on the call, landmark included.",
    "₹1,120 · Frazer Town · delivered 21:14",
  ],
  [
    "A party of six hits a busy tone. They order on the app instead.",
    "₹2,480 · minus 30% commission",
    "Six-cover pre-order taken direct, on your number, at your prices.",
    "₹2,480 · dine-in 21:45",
  ],
  [
    "Nine missed calls in the log. No names worth calling back tomorrow.",
    "9 numbers lost",
    "Nine orders in the dashboard, nine customers in your list.",
    "₹5,700 direct · ready for Sunday’s offer",
  ],
];

export default function NightShift() {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const paused = useRef(false);
  const visible = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (visible.current = e.isIntersecting)),
      { threshold: 0.25 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    let tick = 0;
    const int = window.setInterval(() => {
      if (!visible.current || paused.current) return;
      tick++;
      if (tick >= 5) {
        tick = 0;
        setFade(0);
        window.setTimeout(() => {
          setI((n) => (n + 1) % STEPS.length);
          setFade(1);
        }, 160);
      }
    }, 900);

    return () => {
      io.disconnect();
      window.clearInterval(int);
    };
  }, []);

  function select(n: number) {
    setFade(0);
    window.setTimeout(() => {
      setI(n);
      setFade(1);
    }, 160);
  }

  const s = STEPS[i];
  const fadeStyle = { opacity: fade, transition: "opacity .35s ease" };

  return (
    <section
      id="night"
      ref={sectionRef}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      style={{ background: "#14213D", position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage:
            "radial-gradient(rgba(244,98,58,.85) 1px, transparent 1.3px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 1,
          background:
            "linear-gradient(90deg,transparent,rgba(244,98,58,.6),transparent)",
        }}
      />

      <div
        style={{
          position: "relative",
          ...WRAP,
          padding: "clamp(90px,11vw,130px) 28px clamp(90px,11vw,140px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 40,
            flexWrap: "wrap",
            marginBottom: 14,
          }}
        >
          <div>
            <div
              style={{
                ...mono,
                color: "rgba(255,248,240,.5)",
                marginBottom: 20,
              }}
            >
              One dinner service · Friday · 40 covers
            </div>
            <h2
              style={{
                ...display,
                fontSize: "clamp(30px,4.4vw,54px)",
                lineHeight: 1.04,
                margin: 0,
                color: "#FFF8F0",
                maxWidth: "14em",
              }}
            >
              The kitchen is full. The phone doesn’t care.
            </h2>
          </div>
          <div
            style={{
              ...mono,
              color: "rgba(255,248,240,.45)",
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
                background: "#F4623A",
                animation: "koering 1.4s ease-in-out infinite",
              }}
            />
            Playing · tap a time
          </div>
        </div>

        <div
          style={{
            height: 2,
            background: "rgba(255,248,240,.12)",
            margin: "32px 0 46px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${((i + 1) / STEPS.length) * 100}%`,
              background: "#F4623A",
              transition: "width .4s linear",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 36,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              flex: "1 1 170px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {TIMES.map((t, k) => (
              <button
                key={t}
                onClick={() => select(k)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(255,248,240,.14)",
                  padding: "16px 0",
                  cursor: "pointer",
                  textAlign: "left",
                  color: k === i ? "#FFF8F0" : "rgba(255,248,240,.5)",
                  fontFamily: "var(--f-mono)",
                  fontSize: 14,
                  letterSpacing: ".05em",
                  textTransform: "uppercase",
                  transition: "color .3s ease",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: k === i ? "#F4623A" : "transparent",
                    border: `1px solid ${k === i ? "#F4623A" : "rgba(255,248,240,.35)"}`,
                    flex: "none",
                    transition: "all .3s ease",
                  }}
                />
                {t}
              </button>
            ))}
          </div>

          <div
            style={{
              flex: "999 1 440px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
              gap: 26,
            }}
          >
            <div
              style={{
                border: "1px solid rgba(255,248,240,.16)",
                borderRadius: 18,
                padding: 28,
                background: "rgba(255,248,240,.03)",
                minHeight: 330,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  ...mono,
                  color: "rgba(255,248,240,.5)",
                  marginBottom: 30,
                }}
              >
                <span>Your phone log</span>
                <span style={{ color: "#F4623A" }}>Today</span>
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(244,98,58,.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 26,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 3,
                    height: 22,
                  }}
                >
                  {[8, 14, 20].map((h, n) => (
                    <i
                      key={h}
                      style={{
                        width: 3,
                        height: h,
                        borderRadius: 2,
                        background: `rgba(244,98,58,${0.4 - n * 0.1})`,
                      }}
                    />
                  ))}
                </span>
              </div>
              <div
                style={{
                  fontSize: 19,
                  lineHeight: 1.45,
                  color: "rgba(255,248,240,.82)",
                  textWrap: "pretty",
                  ...fadeStyle,
                }}
              >
                {s[0]}
              </div>
              <div
                style={{
                  ...mono,
                  color: "rgba(255,248,240,.42)",
                  marginTop: "auto",
                  paddingTop: 26,
                  borderTop: "1px solid rgba(255,248,240,.12)",
                  ...fadeStyle,
                }}
              >
                {s[1]}
              </div>
            </div>

            <div
              style={{
                borderRadius: 18,
                padding: 28,
                background: "#FFF8F0",
                minHeight: 330,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 10,
                  backgroundImage:
                    "radial-gradient(circle at 5px 0, transparent 5px, #FFF8F0 5.5px)",
                  backgroundSize: "14px 10px",
                  backgroundColor: "#14213D",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  ...mono,
                  color: "#6B6963",
                  margin: "14px 0 30px",
                }}
              >
                <span>Koe ticket</span>
                <span style={{ color: "#1D9E75" }}>Confirmed</span>
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "1.5px solid rgba(29,158,117,.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 26,
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                  {[0, 1, 2].map((n) => (
                    <i
                      key={n}
                      style={{
                        width: 3,
                        height: 16,
                        borderRadius: 2,
                        background: "#1D9E75",
                      }}
                    />
                  ))}
                </span>
              </div>
              <div
                style={{
                  fontSize: 19,
                  lineHeight: 1.45,
                  color: "#14213D",
                  textWrap: "pretty",
                  ...fadeStyle,
                }}
              >
                {s[2]}
              </div>
              <div
                style={{
                  ...mono,
                  color: "#6B6963",
                  marginTop: "auto",
                  paddingTop: 26,
                  borderTop: "1px dashed rgba(107,105,99,.35)",
                  ...fadeStyle,
                }}
              >
                {s[3]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

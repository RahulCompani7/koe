/* eslint-disable @next/next/no-img-element */
import Reveal from "./Reveal";
import { mono, display, WRAP } from "./tokens";

const SRC =
  "https://images.unsplash.com/photo-1763626080059-523898c7ffef?fm=jpg&q=70&w=1600&auto=format&fit=crop";

const LOG: [string, string, boolean][] = [
  ["20:14 · missed", "— ₹670", false],
  ["20:52 · refunded", "— ₹1,120", false],
  ["21:11 · busy tone", "— ₹2,480", false],
  ["Friday, one service", "— ₹4,270", true],
];

const SPARK = [
  10, 26, 44, 18, 58, 34, 12, 48, 66, 28, 16, 40, 60, 22, 50, 36, 14, 44, 68,
  30,
];

export default function Rooms() {
  return (
    <section
      id="rooms"
      style={{ ...WRAP, padding: "clamp(90px,12vw,150px) 28px 40px" }}
    >
      <Reveal
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 40,
          flexWrap: "wrap",
          marginBottom: 48,
        }}
      >
        <h2
          style={{
            ...display,
            fontSize: "clamp(28px,3.8vw,46px)",
            lineHeight: 1.06,
            margin: 0,
            color: "var(--sumi)",
            maxWidth: "13em",
            textWrap: "pretty",
          }}
        >
          Built for rooms where the phone is the last thing anyone can pick up.
        </h2>
      </Reveal>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          alignItems: "stretch",
        }}
      >
        <figure
          style={{
            margin: 0,
            flex: "1 1 380px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              position: "relative",
              height: "min(46vw,420px)",
              minHeight: 260,
              borderRadius: 16,
              overflow: "hidden",
              background: "var(--kinari)",
            }}
          >
            <img
              src={SRC}
              alt="A full dining room during evening service"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                background:
                  "linear-gradient(150deg,rgba(244,98,58,.14),rgba(20,33,61,.30))",
                mixBlendMode: "multiply",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                pointerEvents: "none",
                ...mono,
                color: "#FFF8F0",
                background: "#14213D",
                borderRadius: 999,
                padding: "5px 11px",
              }}
            >
              01 · The room
            </div>
          </div>
          <figcaption style={{ ...mono, color: "var(--nezumi)" }}>
            Gurugram, 20:41 — a table your app never sees
            <span style={{ opacity: 0.45, fontSize: 9, marginLeft: 8 }}>
              photo{" "}
              <a
                href="https://unsplash.com/@rahulhimkar"
                target="_blank"
                rel="noopener"
                style={{ color: "var(--nezumi)" }}
              >
                Rahul Himkar
              </a>{" "}
              /{" "}
              <a
                href="https://unsplash.com/"
                target="_blank"
                rel="noopener"
                style={{ color: "var(--nezumi)" }}
              >
                Unsplash
              </a>
            </span>
          </figcaption>
        </figure>

        <div
          style={{
            flex: "1 1 300px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              flex: 1,
              minHeight: 260,
              border: "1px solid var(--line)",
              borderRadius: 16,
              background: "var(--kinari)",
              padding: 26,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ ...mono, color: "var(--nezumi)" }}>
              02 · The log · tonight
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontFamily: "var(--f-mono)",
                fontSize: 14,
                color: "var(--sumi)",
              }}
            >
              {LOG.map(([label, value, isTotal]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingBottom: isTotal ? 0 : 9,
                    borderBottom: isTotal
                      ? undefined
                      : "1px dashed var(--line)",
                    color: isTotal ? "var(--sango)" : undefined,
                  }}
                >
                  <span>{label}</span>
                  <span style={{ color: isTotal ? undefined : "var(--nezumi)" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 4,
                height: 52,
              }}
            >
              {SPARK.map((h, i) => (
                <i
                  key={i}
                  style={{
                    flex: 1,
                    height: h,
                    borderRadius: 2,
                    background: "var(--sango)",
                    opacity: 0.35,
                  }}
                />
              ))}
            </div>
          </div>
          <div style={{ ...mono, color: "var(--nezumi)" }}>
            The same night, priced out
          </div>
        </div>
      </div>
    </section>
  );
}

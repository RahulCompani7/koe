"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { mono, display, WRAP } from "./tokens";

const BG = [40, 120, 70, 190, 56, 150, 90, 230, 64, 170, 100, 210, 48, 130, 80, 180];

const inputStyle: React.CSSProperties = {
  background: "transparent",
  border: "1px solid rgba(255,248,240,.22)",
  borderRadius: 12,
  padding: "16px 18px",
  color: "#FFF8F0",
  fontFamily: "var(--f-body)",
  fontSize: 17,
  outline: "none",
};

export default function CTA() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="cta"
      style={{ background: "#14213D", position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
          opacity: 0.07,
          padding: "0 24px",
        }}
      >
        {BG.map((h, i) => (
          <i
            key={i}
            style={{
              flex: 1,
              height: h,
              borderRadius: 4,
              background: "#F4623A",
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "relative",
          ...WRAP,
          padding: "clamp(90px,12vw,150px) 28px",
          display: "flex",
          flexWrap: "wrap",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <Reveal
            as="h2"
            style={{
              ...display,
              fontSize: "clamp(32px,5vw,64px)",
              lineHeight: 1.05,
              margin: "0 0 22px",
              color: "#FFF8F0",
              textWrap: "pretty",
            }}
          >
            Ready for your customers to just... call?
          </Reveal>
          <Reveal
            as="p"
            style={{
              margin: 0,
              fontSize: 19,
              color: "rgba(255,248,240,.66)",
              maxWidth: "26em",
            }}
          >
            Point your number at Koe this week. Keep your menu, your prices and
            your customers.
          </Reveal>
        </div>

        <Reveal
          as="form"
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            setSent(true);
            e.currentTarget.reset();
          }}
          style={{
            flex: "1 1 320px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <input name="name" placeholder="Your name" style={inputStyle} />
          <input
            name="restaurant"
            placeholder="Restaurant name"
            style={inputStyle}
          />
          <input
            name="phone"
            placeholder="Phone"
            style={{ ...inputStyle, fontFamily: "var(--f-mono)", fontSize: 16 }}
          />
          <button
            type="submit"
            style={{
              marginTop: 6,
              background: "#F4623A",
              color: "#FFF8F0",
              border: "none",
              borderRadius: 999,
              padding: "17px 28px",
              fontFamily: "var(--f-body)",
              fontSize: 17,
              fontWeight: 500,
              cursor: "pointer",
              transition: "transform .2s ease,box-shadow .2s ease",
            }}
          >
            Request early access
          </button>
          <div
            style={{
              ...mono,
              fontSize: 13,
              color: "#1D9E75",
              opacity: sent ? 1 : 0,
              transition: "opacity .3s ease",
            }}
          >
            Received — we’ll be in touch
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import { mono, display, WRAP } from "./tokens";

const CARDS: [string, string, string, string, string][] = [
  [
    "Ticket 01",
    "Address",
    "Reads the address back, every time",
    "Unclear flat number or landmark? It asks, repeats it, and only then finalises.",
    "“That’s 14 slash 2, Nandi Durga Road — opposite the temple?”",
  ],
  [
    "Ticket 02",
    "Handoff",
    "Knows when to pass the phone",
    "Bad line, unusual request, an angry regular — it transfers to your staff instead of guessing.",
    "“One moment — putting you through to the counter.”",
  ],
  [
    "Ticket 03",
    "Control",
    "Nothing is final until you accept",
    "You accept, delay or reject from the pass. Customers change or cancel with one reply.",
    "Accept · Delay 15m · Reject",
  ],
];

function TiltCard({
  ticket,
  tag,
  title,
  body,
  quote,
}: {
  ticket: string;
  tag: string;
  title: string;
  body: string;
  quote: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "none";
  }

  return (
    <Reveal>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          border: "1px solid var(--line)",
          borderRadius: 16,
          background: "var(--kinari)",
          padding: "0 0 30px",
          transition: "transform .25s ease",
          willChange: "transform",
          overflow: "hidden",
          height: "100%",
        }}
      >
        <div
          style={{
            borderBottom: "1px dashed var(--line)",
            padding: "14px 26px",
            ...mono,
            color: "var(--nezumi)",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>{ticket}</span>
          <span>{tag}</span>
        </div>
        <div style={{ padding: "26px 26px 0" }}>
          <h3
            style={{
              ...display,
              fontSize: 24,
              margin: "0 0 10px",
              color: "var(--sumi)",
            }}
          >
            {title}
          </h3>
          <p
            style={{
              margin: "0 0 18px",
              fontSize: 17,
              color: "var(--nezumi)",
            }}
          >
            {body}
          </p>
          <div
            style={{
              fontFamily: "var(--f-mono)",
              fontSize: 13,
              color: "var(--sumi)",
              background: "var(--washi)",
              border: "1px solid var(--line)",
              borderRadius: 10,
              padding: 14,
            }}
          >
            {quote}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Trust() {
  return (
    <section
      id="trust"
      style={{ ...WRAP, padding: "clamp(90px,12vw,150px) 28px" }}
    >
      <Reveal style={{ maxWidth: "20em", marginBottom: 56 }}>
        <div
          style={{
            ...mono,
            fontSize: 13,
            color: "var(--nezumi)",
            marginBottom: 20,
          }}
        >
          Reliability
        </div>
        <h2
          style={{
            ...display,
            fontSize: "clamp(28px,4vw,48px)",
            lineHeight: 1.08,
            margin: 0,
            color: "var(--sumi)",
            textWrap: "pretty",
          }}
        >
          Real calls are messy. Koe is built for that.
        </h2>
      </Reveal>

      <div
        className="koe-trust-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: 24,
          perspective: 1000,
        }}
      >
        {CARDS.map(([ticket, tag, title, body, quote]) => (
          <TiltCard
            key={ticket}
            ticket={ticket}
            tag={tag}
            title={title}
            body={body}
            quote={quote}
          />
        ))}
      </div>
    </section>
  );
}

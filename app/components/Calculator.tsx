"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { mono, display, WRAP, EASE } from "./tokens";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function Slider({
  label,
  out,
  min,
  max,
  value,
  onChange,
}: {
  label: string;
  out: string;
  min: number;
  max: number;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          ...mono,
          color: "var(--nezumi)",
        }}
      >
        <span>{label}</span>
        <span
          style={{
            fontFamily: "var(--f-display)",
            fontSize: 24,
            letterSpacing: "-.01em",
            textTransform: "none",
            color: "var(--sumi)",
          }}
        >
          {out}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", height: 22, cursor: "pointer" }}
      />
    </div>
  );
}

function Row({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        alignItems: "baseline",
        padding: "16px 0",
        borderBottom: "1px dashed var(--line)",
      }}
    >
      <span style={{ ...mono, color: "var(--nezumi)" }}>{label}</span>
      <span
        style={{
          fontFamily: "var(--f-mono)",
          fontSize: 17,
          color: color ?? "var(--sumi)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export default function Calculator() {
  const [calls, setCalls] = useState(40);
  const [avg, setAvg] = useState(520);
  const [share, setShare] = useState(45);

  const missedMonth = calls * 0.22 * 30;
  const lost = missedMonth * avg;
  const appRevenue = calls * 30 * (share / 100) * avg;
  const commission = appRevenue * 0.25;
  const recovered = lost * 0.7 + commission * 0.25 - 4999;
  const total = Math.max(1, lost + commission);
  const barA = Math.max(6, Math.min(100, (commission / total) * 100));
  const barB = Math.max(
    10,
    Math.min(100, (Math.max(0, recovered) / total) * 100),
  );

  return (
    <section
      id="calc"
      style={{ ...WRAP, padding: "0 28px clamp(90px,12vw,140px)" }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 56,
          alignItems: "stretch",
        }}
      >
        <Reveal
          style={{
            flex: "1 1 360px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: 30,
          }}
        >
          <div>
            <div
              style={{ ...mono, color: "var(--nezumi)", marginBottom: 20 }}
            >
              Run your own numbers
            </div>
            <h2
              style={{
                ...display,
                fontSize: "clamp(28px,3.8vw,46px)",
                lineHeight: 1.06,
                margin: "0 0 14px",
                color: "var(--sumi)",
                textWrap: "pretty",
              }}
            >
              What is the phone costing you this month?
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 17,
                color: "var(--nezumi)",
                maxWidth: "26em",
                textWrap: "pretty",
              }}
            >
              Drag the three sliders to your service. Nothing is sent anywhere.
            </p>
          </div>

          <Slider
            label="Calls a night"
            out={String(calls)}
            min={10}
            max={150}
            value={calls}
            onChange={setCalls}
          />
          <Slider
            label="Average order"
            out={inr(avg)}
            min={150}
            max={1500}
            value={avg}
            onChange={setAvg}
          />
          <Slider
            label="Share through apps"
            out={`${share}%`}
            min={0}
            max={100}
            value={share}
            onChange={setShare}
          />
        </Reveal>

        <Reveal
          style={{
            flex: "1 1 380px",
            minWidth: 0,
            border: "1px solid var(--line)",
            borderRadius: 18,
            background: "var(--kinari)",
            padding: "clamp(24px,3vw,34px)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ ...mono, color: "var(--nezumi)", marginBottom: 10 }}>
            Estimated · one month
          </div>

          <Row
            label="Calls nobody answers"
            value={`${Math.round(missedMonth)} calls`}
          />
          <Row label="Orders walking away" value={inr(lost)} />
          <Row
            label="Commission paid to apps"
            value={`−${inr(commission)}`}
            color="var(--sango)"
          />
          <Row
            label="Koe, flat (indicative)"
            value="−₹4,999"
            color="var(--matcha)"
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 20,
              paddingTop: 26,
            }}
          >
            <span
              style={{
                ...mono,
                color: "var(--nezumi)",
                maxWidth: "9em",
                lineHeight: 1.6,
              }}
            >
              You’d keep about
            </span>
            <span
              style={{
                ...display,
                fontSize: "clamp(34px,4.4vw,54px)",
                lineHeight: 1,
                color: "var(--sumi)",
              }}
            >
              {inr(Math.max(0, recovered))}
            </span>
          </div>

          <div
            style={{
              marginTop: 24,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {[
              ["Today", barA, "var(--nezumi)", "var(--nezumi)"],
              ["With Koe", barB, "var(--sango)", "var(--sango)"],
            ].map(([label, w, barColor, labelColor]) => (
              <div
                key={label as string}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <span
                  style={{
                    ...mono,
                    color: labelColor as string,
                    width: "5.5em",
                    flex: "none",
                  }}
                >
                  {label as string}
                </span>
                <span
                  style={{
                    flex: 1,
                    height: 12,
                    background: "rgba(107,105,99,.16)",
                    borderRadius: 6,
                    overflow: "hidden",
                  }}
                >
                  <i
                    style={{
                      display: "block",
                      height: "100%",
                      width: `${w as number}%`,
                      background: barColor as string,
                      transition: `width .4s ${EASE}`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              ...mono,
              fontSize: 11,
              color: "var(--nezumi)",
              marginTop: 22,
              lineHeight: 1.7,
            }}
          >
            Assumes 22% of calls go unanswered at peak, Koe recovers 70% of
            them, and a quarter of app revenue moves direct. Your mileage is
            your kitchen’s.
          </div>
        </Reveal>
      </div>
    </section>
  );
}

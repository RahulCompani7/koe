import Reveal from "./Reveal";
import { mono, display, WRAP } from "./tokens";

const STACK: [string, string[]][] = [
  ["Interface", ["Next.js", "TypeScript", "Tailwind"]],
  ["Services", ["Node.js", "Express", "MongoDB"]],
  ["Channels", ["WhatsApp Cloud API", "Exotel"]],
  ["Voice + agent", ["Deepgram STT", "Claude tool-use", "Polly TTS"]],
  ["Cloud", ["AWS Lambda", "S3", "CloudWatch"]],
];

const PHASES: [string, string, string, "done" | "now" | "next"][] = [
  [
    "01",
    "WhatsApp ordering",
    "Menu matching, address capture and a live order dashboard — the whole loop, text only.",
    "now",
  ],
  [
    "02",
    "The voice agent",
    "Telephony streaming into speech-to-text, Claude tool-use for structured orders, spoken confirmation back.",
    "next",
  ],
  [
    "03",
    "Messy-call handling",
    "Address read-back with geocoding, language detection with human handoff, cancel and update flows.",
    "next",
  ],
  [
    "04",
    "Onto AWS",
    "Webhook processing to Lambda, call audio to S3, logs and alerts through CloudWatch.",
    "next",
  ],
];

const LABEL: Record<"done" | "now" | "next", [string, string]> = {
  done: ["Shipped", "var(--matcha)"],
  now: ["Building", "var(--sango)"],
  next: ["Planned", "var(--nezumi)"],
};

export default function BuiltWith() {
  return (
    <section
      id="built"
      style={{
        background: "var(--kinari)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div style={{ ...WRAP, padding: "clamp(90px,12vw,150px) 28px" }}>
        <Reveal style={{ maxWidth: "34em", marginBottom: 56 }}>
          <div
            style={{
              ...mono,
              fontSize: 13,
              color: "var(--nezumi)",
              marginBottom: 20,
            }}
          >
            How it’s built
          </div>
          <h2
            style={{
              ...display,
              fontSize: "clamp(28px,4vw,48px)",
              lineHeight: 1.08,
              margin: "0 0 18px",
              color: "var(--sumi)",
              textWrap: "pretty",
            }}
          >
            An early-stage project, built in the open.
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 18,
              color: "var(--nezumi)",
              textWrap: "pretty",
            }}
          >
            Koe is a working prototype, not a live service yet. The order flow
            on this page is a simulation of the real thing. Everything below is
            what it actually runs on — and what’s still ahead.
          </p>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 56,
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <div
              style={{ ...mono, color: "var(--nezumi)", marginBottom: 24 }}
            >
              The roadmap
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 0,
              }}
            >
              {PHASES.map(([n, title, body, state]) => {
                const [labelText, labelColor] = LABEL[state];
                return (
                  <Reveal
                    key={n}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: 22,
                      padding: "24px 0",
                      borderTop: "1px solid var(--line)",
                      alignItems: "start",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--f-mono)",
                        fontSize: 13,
                        color: "var(--nezumi)",
                        paddingTop: 4,
                      }}
                    >
                      {n}
                    </div>
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: 12,
                          flexWrap: "wrap",
                          marginBottom: 6,
                        }}
                      >
                        <h3
                          style={{
                            ...display,
                            fontSize: 24,
                            margin: 0,
                            color: "var(--sumi)",
                          }}
                        >
                          {title}
                        </h3>
                        <span
                          style={{
                            ...mono,
                            fontSize: 11,
                            color: labelColor,
                            border: `1px solid ${labelColor}`,
                            borderRadius: 999,
                            padding: "2px 9px",
                          }}
                        >
                          {labelText}
                        </span>
                      </div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 17,
                          color: "var(--nezumi)",
                          maxWidth: "32em",
                        }}
                      >
                        {body}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal
            style={{
              flex: "1 1 320px",
              minWidth: 0,
              border: "1px solid var(--line)",
              borderRadius: 18,
              background: "var(--washi)",
              padding: "clamp(24px,3vw,32px)",
            }}
          >
            <div
              style={{ ...mono, color: "var(--nezumi)", marginBottom: 22 }}
            >
              The stack
            </div>

            {STACK.map(([group, items]) => (
              <div key={group} style={{ marginBottom: 22 }}>
                <div
                  style={{
                    fontFamily: "var(--f-mono)",
                    fontSize: 11,
                    letterSpacing: ".05em",
                    textTransform: "uppercase",
                    color: "var(--nezumi)",
                    marginBottom: 10,
                  }}
                >
                  {group}
                </div>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
                >
                  {items.map((item) => (
                    <span key={item} className="koe-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div
              style={{
                borderTop: "1px dashed var(--line)",
                paddingTop: 20,
                marginTop: 4,
              }}
            >
              <a
                href="https://github.com/RahulCompani7/koe"
                target="_blank"
                rel="noopener"
                className="koe-btn-ghost"
                style={{
                  display: "inline-block",
                  border: "1px solid var(--line)",
                  borderRadius: 999,
                  padding: "12px 22px",
                  fontSize: 15,
                  color: "var(--sumi)",
                }}
              >
                Read the code on GitHub →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

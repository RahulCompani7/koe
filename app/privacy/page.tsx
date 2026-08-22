import type { Metadata } from "next";
import Link from "next/link";
import Wordmark from "../components/Wordmark";
import { mono, display, WRAP } from "../components/tokens";

export const metadata: Metadata = {
  title: "Privacy policy — Koe",
  description:
    "How Koe handles messages, orders and personal data. Koe is an early-stage prototype.",
};

const SECTIONS: [string, string[]][] = [
  [
    "What this is",
    [
      "Koe is an early-stage prototype of an AI agent that takes restaurant orders over WhatsApp and phone. It is not a live commercial service. This policy describes how the prototype handles data during development and pilot testing.",
    ],
  ],
  [
    "What we collect",
    [
      "When you message a phone number connected to Koe, we receive and store the content of your messages, your WhatsApp phone number, your WhatsApp profile name, and any delivery address you provide during the conversation.",
      "We also store the resulting order — items, quantities, prices and status — so the restaurant can fulfil it.",
    ],
  ],
  [
    "Why we collect it",
    [
      "Solely to take, confirm and fulfil your order, and to let the restaurant see and manage the orders placed with them. We do not use it for advertising, and we do not sell it.",
    ],
  ],
  [
    "Who it is shared with",
    [
      "The restaurant you ordered from can see your order, name, phone number and delivery address.",
      "Message content is sent to Google's Gemini API to interpret the order. Meta's WhatsApp Business Platform carries the messages themselves. Order data is stored in MongoDB Atlas.",
      "We do not share your data with anyone else.",
    ],
  ],
  [
    "How long it is kept",
    [
      "Conversation history is capped at the most recent turns of your chat. Orders are retained while the prototype is under development. There is no long-term archive.",
    ],
  ],
  [
    "Your choices",
    [
      "You can ask the agent to cancel an order at any time. To have your data deleted, or to ask what is held about you, email the address below and we will remove it.",
    ],
  ],
  [
    "Contact",
    [
      "Rahul Compani — rahulcompani7@gmail.com",
    ],
  ],
];

export default function PrivacyPage() {
  return (
    <div className="koe-root" style={{ minHeight: "100vh" }}>
      <div style={{ ...WRAP, padding: "clamp(56px,7vw,96px) 28px 96px" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            color: "var(--sumi)",
            marginBottom: 48,
          }}
        >
          <Wordmark size={26} />
        </Link>

        <div
          style={{ ...mono, color: "var(--nezumi)", marginBottom: 18 }}
        >
          Privacy policy · last updated 22 August 2026
        </div>

        <h1
          style={{
            ...display,
            fontSize: "clamp(32px,4.4vw,52px)",
            lineHeight: 1.06,
            margin: "0 0 40px",
            color: "var(--sumi)",
            maxWidth: "14em",
          }}
        >
          What Koe does with your messages.
        </h1>

        <div style={{ maxWidth: "38em" }}>
          {SECTIONS.map(([heading, paragraphs]) => (
            <section
              key={heading}
              style={{
                borderTop: "1px solid var(--line)",
                paddingTop: 24,
                marginBottom: 36,
              }}
            >
              <h2
                style={{
                  ...display,
                  fontSize: 22,
                  margin: "0 0 12px",
                  color: "var(--sumi)",
                }}
              >
                {heading}
              </h2>
              {paragraphs.map((p) => (
                <p
                  key={p}
                  style={{
                    margin: "0 0 12px",
                    fontSize: 17,
                    lineHeight: 1.6,
                    color: "var(--nezumi)",
                  }}
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <Link
          href="/"
          className="koe-btn-ghost"
          style={{
            display: "inline-block",
            border: "1px solid var(--line)",
            borderRadius: 999,
            padding: "12px 24px",
            fontSize: 15,
            color: "var(--sumi)",
          }}
        >
          ← Back to Koe
        </Link>
      </div>
    </div>
  );
}

import Reveal from "./Reveal";
import { mono, display, WRAP } from "./tokens";

const AGG: [string, string, boolean][] = [
  ["Order value", "₹670", false],
  ["Platform commission", "−₹201", false],
  ["Payout to you", "₹469", true],
  ["Customer record", "Theirs", false],
  ["Live in", "Weeks of onboarding", false],
];

const KOE: [string, string, boolean][] = [
  ["Order value", "₹670", false],
  ["Commission", "₹0", false],
  ["Payout to you", "₹670", true],
  ["Customer record", "Yours, with the number", false],
  ["Live in", "An afternoon", false],
];

function Line({
  label,
  value,
  big,
  dashed,
  valueColor,
}: {
  label: string;
  value: string;
  big?: boolean;
  dashed: string;
  valueColor?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 16,
        alignItems: "baseline",
        padding: "15px 0",
        borderBottom: `1px dashed ${dashed}`,
      }}
    >
      <span style={{ ...mono, color: "var(--nezumi)" }}>{label}</span>
      <span
        style={{
          fontFamily: "var(--f-mono)",
          fontSize: big ? 20 : 16,
          color: valueColor ?? "var(--sumi)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export default function Why() {
  return (
    <section id="why" style={{ ...WRAP, padding: "clamp(90px,12vw,150px) 28px" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 56,
          alignItems: "center",
        }}
      >
        <Reveal style={{ flex: "1 1 340px", minWidth: 0 }}>
          <div
            style={{ ...mono, color: "var(--nezumi)", marginBottom: 22 }}
          >
            Why it’s different
          </div>
          <h2
            style={{
              ...display,
              fontSize: "clamp(30px,4.2vw,52px)",
              lineHeight: 1.05,
              margin: "0 0 20px",
              color: "var(--sumi)",
              textWrap: "pretty",
            }}
          >
            One ₹670 order. Two very different pieces of paper.
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 19,
              color: "var(--nezumi)",
              maxWidth: "28em",
              textWrap: "pretty",
            }}
          >
            Same food, same kitchen, same customer. The only difference is who
            the order belongs to when the night ends.
          </p>
        </Reveal>

        <div
          style={{
            flex: "1 1 460px",
            minWidth: 0,
            position: "relative",
            padding: "20px 0 30px",
            perspective: 1200,
          }}
        >
          <Reveal
            style={{
              width: "82%",
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "30px 30px 18px",
              background:
                "repeating-linear-gradient(135deg,var(--kinari),var(--kinari) 9px,rgba(107,105,99,.06) 9px,rgba(107,105,99,.06) 18px)",
            }}
          >
            <div style={{ transform: "rotate(-2.2deg)" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 18,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--f-display)",
                      fontWeight: 400,
                      fontSize: 24,
                      color: "var(--nezumi)",
                      lineHeight: 1.1,
                    }}
                  >
                    Aggregator invoice
                  </div>
                  <div
                    style={{ ...mono, color: "var(--nezumi)", marginTop: 6 }}
                  >
                    Their app · their customer
                  </div>
                </div>
                <div style={{ ...mono, color: "var(--nezumi)" }}>#AGG-88214</div>
              </div>
              {AGG.map(([l, v, big]) => (
                <Line
                  key={l}
                  label={l}
                  value={v}
                  big={big}
                  dashed="rgba(107,105,99,.3)"
                  valueColor={big ? "var(--nezumi)" : undefined}
                />
              ))}
            </div>
          </Reveal>

          <Reveal
            style={{
              width: "88%",
              marginLeft: "auto",
              marginTop: -28,
              position: "relative",
              zIndex: 2,
              border: "1px solid var(--line)",
              borderRadius: 14,
              background: "var(--washi)",
              overflow: "hidden",
            }}
          >
            <div style={{ transform: "rotate(1.4deg)" }}>
              <div
                style={{
                  height: 10,
                  backgroundImage:
                    "radial-gradient(circle at 6px 10px, transparent 5px, var(--washi) 5.5px)",
                  backgroundSize: "16px 10px",
                  backgroundColor: "var(--kinari)",
                }}
              />
              <div style={{ padding: "26px 30px", position: "relative" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 18,
                  }}
                >
                  <div
                    style={{
                      ...display,
                      fontSize: 30,
                      color: "var(--sumi)",
                    }}
                  >
                    Koe ticket
                  </div>
                  <div style={{ ...mono, color: "var(--nezumi)" }}>#2214</div>
                </div>
                {KOE.map(([l, v, big]) => (
                  <Line
                    key={l}
                    label={l}
                    value={v}
                    big={big}
                    dashed="var(--line)"
                  />
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    paddingTop: 18,
                    gap: 20,
                  }}
                >
                  <div
                    style={{
                      ...mono,
                      color: "var(--nezumi)",
                      maxWidth: "22em",
                    }}
                  >
                    Your number · a phone call · your customer
                  </div>
                  <div
                    style={{
                      border: "2px solid var(--sango)",
                      color: "var(--sango)",
                      borderRadius: 999,
                      padding: "9px 18px",
                      fontFamily: "var(--f-mono)",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: ".14em",
                      transform: "rotate(-6deg)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Yours
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { mono } from "./tokens";

const ITEMS: [string, boolean][] = [
  ["20:14 missed · +91 98••• ••210", false],
  ["20:19 missed · new customer", true],
  ["20:31 whatsapp · unread 4", false],
  ["20:44 missed · regular", false],
  ["20:52 called back · no answer", false],
  ["21:03 missed · +91 90••• ••887", false],
  ["21:11 missed · party of 6", true],
  ["21:26 wrong address · redelivery", false],
  ["21:38 missed · after close", false],
  ["21:47 whatsapp · unread 9", false],
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div style={{ display: "flex" }} aria-hidden={hidden}>
      {ITEMS.map(([text, accent]) => (
        <span
          key={text}
          style={{
            padding: "0 22px",
            borderRight: "1px solid var(--line)",
            color: accent ? "var(--sango)" : undefined,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        background: "var(--kinari)",
        overflow: "hidden",
        padding: "14px 0",
        marginTop: 40,
        maskImage:
          "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "koemarquee 42s linear infinite",
          ...mono,
          fontSize: 13,
          color: "var(--nezumi)",
        }}
      >
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

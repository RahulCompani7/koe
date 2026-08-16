import Wordmark from "./Wordmark";
import { WRAP } from "./tokens";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#14213D",
        borderTop: "1px solid rgba(255,248,240,.1)",
      }}
    >
      <div
        style={{
          ...WRAP,
          padding: "56px 28px",
          display: "flex",
          alignItems: "center",
          gap: 40,
          flexWrap: "wrap",
        }}
      >
        <Wordmark size={22} color="#FFF8F0" accent="#F4623A" />

        <div style={{ fontSize: 16, color: "rgba(255,248,240,.6)" }}>
          The voice behind the order
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            marginLeft: "auto",
            alignItems: "center",
            fontFamily: "var(--f-mono)",
            fontSize: 13,
            letterSpacing: ".05em",
          }}
        >
          <a
            href="mailto:rahulcompani7@gmail.com"
            style={{ color: "rgba(255,248,240,.75)" }}
          >
            rahulcompani7@gmail.com
          </a>
          <a
            href="https://github.com/RahulCompani7"
            style={{ color: "rgba(255,248,240,.75)" }}
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/rahul-compani"
            style={{ color: "rgba(255,248,240,.75)" }}
          >
            LinkedIn
          </a>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1.5px solid #F4623A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            {[8, 14, 8].map((h, i) => (
              <i
                key={i}
                style={{
                  width: 2.5,
                  height: h,
                  borderRadius: 2,
                  background: "#F4623A",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

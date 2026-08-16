/* eslint-disable @next/next/no-img-element */
import { mono, display, WRAP } from "./tokens";

const SRC =
  "https://images.unsplash.com/photo-1760169799369-2b8574466735?fm=jpg&q=70&w=2200&auto=format&fit=crop";

export default function PassPhoto() {
  return (
    <section
      style={{ position: "relative", background: "#14213D", overflow: "hidden" }}
    >
      <div
        style={{
          position: "relative",
          height: "min(58vw,560px)",
          minHeight: 340,
        }}
      >
        <img
          src={SRC}
          alt="A busy restaurant kitchen pass during service"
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
              "linear-gradient(90deg,rgba(20,33,61,.88) 0%,rgba(20,33,61,.42) 46%,rgba(244,98,58,.22) 100%)",
            mixBlendMode: "multiply",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div style={{ ...WRAP, padding: "0 28px", width: "100%" }}>
            <div style={{ maxWidth: "15em" }}>
              <div
                style={{
                  ...mono,
                  color: "rgba(255,248,240,.6)",
                  marginBottom: 18,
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
                20:41 · the pass
              </div>
              <div
                style={{
                  ...display,
                  fontSize: "clamp(26px,3.6vw,46px)",
                  lineHeight: 1.05,
                  color: "#FFF8F0",
                  textWrap: "pretty",
                }}
              >
                Nobody in this room is free to answer a phone.
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 16,
            bottom: 10,
            zIndex: 3,
            fontFamily: "var(--f-mono)",
            fontSize: 9,
            color: "rgba(255,248,240,.4)",
          }}
        >
          Photo by{" "}
          <a
            href="https://unsplash.com/@blackieshoot"
            target="_blank"
            rel="noopener"
            style={{ color: "rgba(255,248,240,.55)" }}
          >
            blackieshoot
          </a>{" "}
          on{" "}
          <a
            href="https://unsplash.com/"
            target="_blank"
            rel="noopener"
            style={{ color: "rgba(255,248,240,.55)" }}
          >
            Unsplash
          </a>
        </div>

        <div
          className="koe-hide-sm"
          style={{
            position: "absolute",
            right: 28,
            top: 28,
            pointerEvents: "none",
            background: "#FFF8F0",
            borderRadius: 14,
            padding: "16px 18px",
            width: 250,
            transform: "rotate(2deg)",
          }}
        >
          <div
            style={{
              ...mono,
              color: "#6B6963",
              display: "flex",
              justifyContent: "space-between",
              paddingBottom: 10,
              borderBottom: "1px dashed rgba(107,105,99,.35)",
            }}
          >
            <span>#2214</span>
            <span style={{ color: "#1D9E75" }}>Confirmed</span>
          </div>
          <div
            style={{
              fontFamily: "var(--f-mono)",
              fontSize: 13,
              color: "#14213D",
              paddingTop: 10,
              lineHeight: 1.7,
            }}
          >
            2× Paneer Tikka
            <br />
            1× Butter Naan
            <br />
            1× Masala Chai
          </div>
        </div>
      </div>
    </section>
  );
}

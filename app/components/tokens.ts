import type { CSSProperties } from "react";

export const mono: CSSProperties = {
  fontFamily: "var(--f-mono)",
  fontSize: 12,
  letterSpacing: ".05em",
  textTransform: "uppercase",
};

export const display: CSSProperties = {
  fontFamily: "var(--f-display)",
  fontWeight: 600,
  letterSpacing: "-.02em",
};

export const WRAP: CSSProperties = {
  maxWidth: 1280,
  margin: "0 auto",
};

export const EASE = "cubic-bezier(.22,1,.36,1)";

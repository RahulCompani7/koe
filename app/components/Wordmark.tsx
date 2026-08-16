export default function Wordmark({
  size = 28,
  color = "var(--sumi)",
  accent = "var(--sango)",
  animated = true,
}: {
  size?: number;
  color?: string;
  accent?: string;
  animated?: boolean;
}) {
  const bar = (h: number, delay: number) => (
    <i
      style={{
        display: "block",
        width: Math.max(2, size / 11),
        height: h,
        borderRadius: 2,
        background: accent,
        transformOrigin: "center",
        animation: animated
          ? `koewave 1.2s ease-in-out ${delay}s infinite`
          : "none",
      }}
    />
  );

  return (
    <span
      style={{
        fontFamily: "var(--f-display)",
        fontWeight: 600,
        fontSize: size,
        letterSpacing: "-.02em",
        display: "flex",
        alignItems: "baseline",
        gap: 1,
        flex: "none",
        color,
      }}
    >
      <span>k</span>
      <span style={{ position: "relative", display: "inline-block" }}>
        <span style={{ opacity: 0.001 }}>o</span>
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          {bar(size * 0.36, 0)}
          {bar(size * 0.57, 0.15)}
          {bar(size * 0.36, 0.3)}
        </span>
      </span>
      <span>e</span>
    </span>
  );
}

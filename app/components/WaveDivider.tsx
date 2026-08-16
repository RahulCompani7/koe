import { WRAP } from "./tokens";

const BARS = Array.from({ length: 44 }, (_, i) => {
  const wave = Math.sin(i * 0.42) * 0.5 + 0.5;
  return {
    h: 8 + Math.round(wave * 76),
    o: 0.3 + wave * 0.4,
    d: 1.6 + (i % 12) * 0.18,
    delay: (i * 0.035).toFixed(2),
  };
});

export default function WaveDivider() {
  return (
    <div aria-hidden="true" style={{ ...WRAP, padding: "40px 28px 110px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 4,
          height: 110,
          borderBottom: "1px solid var(--line)",
          paddingBottom: 2,
        }}
      >
        {BARS.map((b, i) => (
          <i
            key={i}
            style={{
              flex: 1,
              height: b.h,
              borderRadius: 3,
              background: "var(--sango)",
              opacity: b.o,
              transformOrigin: "bottom",
              animation: `koewave ${b.d}s ease-in-out ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

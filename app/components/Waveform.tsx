"use client";

const BAR_HEIGHTS = [0.4, 0.65, 1, 0.65, 0.4, 0.8, 0.5];

export default function Waveform({
  size = "md",
  color = "var(--sango)",
  animated = true,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  color?: string;
  animated?: boolean;
  className?: string;
}) {
  const dims = {
    sm: { h: 16, w: 3, gap: 3 },
    md: { h: 28, w: 4, gap: 4 },
    lg: { h: 56, w: 6, gap: 6 },
  }[size];

  return (
    <div
      className={`flex items-end ${className}`}
      style={{ height: dims.h, gap: dims.gap }}
      aria-hidden="true"
    >
      {BAR_HEIGHTS.map((h, i) => (
        <span
          key={i}
          style={{
            width: dims.w,
            height: "100%",
            borderRadius: dims.w,
            background: color,
            transformOrigin: "bottom",
            transform: `scaleY(${h})`,
            display: "inline-block",
            animation: animated
              ? `koe-wave ${1.1 + (i % 3) * 0.2}s ease-in-out ${i * 0.09}s infinite`
              : "none",
          }}
        />
      ))}
    </div>
  );
}

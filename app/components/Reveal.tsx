"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { EASE } from "./tokens";

export default function Reveal({
  children,
  style,
  delay = 0,
  as: Tag = "div",
  ...rest
}: {
  children: ReactNode;
  style?: CSSProperties;
  delay?: number;
  as?: "div" | "section" | "figure" | "form" | "h2" | "p";
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(22px)";
    el.style.transitionDelay = `${delay}s`;

    const show = () => {
      el.style.transition = `opacity .7s ${EASE}, transform .7s ${EASE}`;
      el.style.opacity = "1";
      el.style.transform = "none";
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show();
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "-60px 0px -50px" },
    );
    io.observe(el);

    const fallback = window.setTimeout(show, 2600);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [delay]);

  const Comp = Tag as "div";
  return (
    <Comp ref={ref as React.Ref<HTMLDivElement>} style={style} {...rest}>
      {children}
    </Comp>
  );
}

"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

/** Card that tilts in 3D toward the pointer, like a physical object. */
export function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || event.pointerType === "touch") return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty("--ty", `${x * 10}deg`);
    element.style.setProperty("--tx", `${y * -10}deg`);
    element.style.setProperty("--lift", "-6px");
  }

  function handleLeave() {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--ty", "0deg");
    element.style.setProperty("--tx", "0deg");
    element.style.setProperty("--lift", "0px");
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`tilt ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { ProductArt } from "@/components/product-art";

/**
 * The hero's 3D stage: layered product renders on a perspective stage that
 * tilts toward the pointer, with slow floating motion while idle.
 *
 * Positioning in depth (translateZ) sits on the outer wrappers; the floating
 * keyframe animation runs on inner elements so both transforms compose.
 */
export function HeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--ry", `${x * 16}deg`);
        stage.style.setProperty("--rx", `${y * -12}deg`);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--rx", "0deg");
    };

    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={sceneRef} className="scene relative mx-auto h-[26rem] w-full max-w-md md:h-[30rem]">
      <div ref={stageRef} className="stage relative h-full w-full">
        {/* Back layer: soft glow and rotating dotted ring */}
        <div
          className="absolute left-1/2 top-1/2"
          style={{ transform: "translate(-50%, -50%) translateZ(-80px)" }}
        >
          <div className="h-80 w-80 rounded-full bg-wine/10 blur-3xl" />
        </div>
        <div
          className="absolute left-1/2 top-1/2"
          style={{ transform: "translate(-50%, -50%) translateZ(-40px)" }}
        >
          <div className="spin-slow h-[21rem] w-[21rem] rounded-full border border-dashed border-beige-deep/40 md:h-[24rem] md:w-[24rem]" />
        </div>

        {/* Middle layer: supporting products */}
        <div
          className="absolute left-0 top-24 w-24 md:w-28"
          style={{ transform: "translateZ(10px) rotate(-8deg)" }}
        >
          <div className="float-slow">
            <ProductArt
              variant="tube"
              tone={["#c9b29a", "#a3866a"]}
              id="hero-tube"
              className="w-full drop-shadow-xl"
            />
          </div>
        </div>
        <div
          className="absolute right-0 top-36 w-24 md:w-28"
          style={{ transform: "translateZ(50px) rotate(9deg)" }}
        >
          <div className="float-delayed">
            <ProductArt
              variant="bottle"
              tone={["#5e2730", "#2e1216"]}
              id="hero-bottle"
              className="w-full drop-shadow-xl"
            />
          </div>
        </div>

        {/* Front layer: the hero jar */}
        <div
          className="absolute left-1/2 top-8 w-44 md:w-52"
          style={{ transform: "translateX(-50%) translateZ(90px)" }}
        >
          <div className="float">
            <ProductArt
              variant="jar"
              tone={["#8a3a44", "#4c1f26"]}
              id="hero-jar"
              className="w-full drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Floating glass chips */}
        <div
          className="absolute -left-2 bottom-16 md:left-0"
          style={{ transform: "translateZ(70px)" }}
        >
          <div className="glass float-delayed rounded-2xl border border-line px-4 py-3 shadow-lg">
            <p className="text-xs text-muted">Verträglichkeit</p>
            <p className="text-sm font-medium text-ink">Dermatologisch getestet</p>
          </div>
        </div>
        <div
          className="absolute -right-2 bottom-6 md:right-4"
          style={{ transform: "translateZ(110px)" }}
        >
          <div className="glass float-slow rounded-2xl border border-line px-4 py-3 shadow-lg">
            <p className="text-xs text-muted">Farbnuancen</p>
            <p className="text-sm font-medium text-ink">6 Töne, endlos mischbar</p>
          </div>
        </div>
      </div>
    </div>
  );
}

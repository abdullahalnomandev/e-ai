"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EuryDesktopScreens } from "@/features/site/eury-code/EuryDesktopScreens";
import { hasFinePointer, motionStore } from "@/features/site/lib/motion";

const REST_RX = 6;
const REST_RY = -12;

export function EuryCodeHeroIDEStage({ layout = "hero" }: { layout?: "hero" | "band" }) {
  const band = layout === "band";
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const time = useRef(0);

  useEffect(() => {
    const tilt = tiltRef.current;
    const stage = stageRef.current;
    if (!tilt || !stage) return;

    if (motionStore.reduced) {
      tilt.style.transform = `rotateX(${REST_RX}deg) rotateY(${REST_RY}deg)`;
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (!hasFinePointer()) return;
      const r = stage.getBoundingClientRect();
      pointer.current.x = (e.clientX - r.left) / r.width - 0.5;
      pointer.current.y = (e.clientY - r.top) / r.height - 0.5;
    };

    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    const tick = () => {
      time.current += 0.016;
      const t = time.current;

      smooth.current.x += (pointer.current.x - smooth.current.x) * 0.065;
      smooth.current.y += (pointer.current.y - smooth.current.y) * 0.065;

      const idleRy = Math.sin(t * 0.42) * 2.8;
      const idleRx = Math.cos(t * 0.38) * 1.4;
      const idleY = Math.sin(t * 0.65) * 7;

      const rx = REST_RX + idleRx - smooth.current.y * 14;
      const ry = REST_RY + idleRy + smooth.current.x * 18;
      const heroScroll = band ? 0 : motionStore.heroProgress;
      const y = idleY + heroScroll * -28;
      const scale = 1 - heroScroll * 0.06;

      tilt.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [band]);

  return (
    <div
      ref={stageRef}
      className={
        band
          ? "hero-ide-stage relative mx-auto w-full min-w-0 max-w-xl touch-pan-y lg:mx-0 lg:max-w-none"
          : "hero-ide-stage relative mx-auto w-full max-w-[640px] touch-pan-y lg:ml-auto"
      }
      style={{ perspective: 1600, transformStyle: "preserve-3d" }}
    >
      <div
        ref={tiltRef}
        className="hero-ide-tilt relative will-change-transform"
        style={{ transformStyle: "preserve-3d", transform: `rotateX(${REST_RX}deg) rotateY(${REST_RY}deg)` }}
      >
        <div className="hero-ide-shell relative min-h-[17.5rem] overflow-hidden rounded-[1.05rem] border border-white/10 bg-[#161619] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] sm:min-h-[20.5rem] lg:min-h-[22rem]">
          <EuryDesktopScreens screen="code" flush className="h-full min-h-[inherit]" />
        </div>
      </div>
    </div>
  );
}

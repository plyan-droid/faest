import { useEffect, useRef } from "react";
import wave from "@/assets/light-wave.jpg";

/**
 * The Faest light wave, rendered from a still matching the brand sample.
 * Scrolling makes it sway in an S (left bend, then right bend) and the mouse tilts it slightly.
 */
export function LightStream() {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, s = window.scrollY, mx = 0, my = 0, smx = 0, smy = 0;
    const loop = (t: number) => {
      s += (window.scrollY - s) * 0.08;
      smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
      const p = s / window.innerHeight;
      const time = reduce ? 0 : t * 0.0004;
      const side = Math.sin(p * Math.PI * 0.6); // swings left/right as you scroll: an S
      const x = side * 12 + smx * 2;
      const y = Math.cos(p * Math.PI * 0.6) * 6 + Math.sin(time) * 1.5 + smy * 2;
      const rot = -side * 8 + Math.sin(time * 0.8) * 1;
      const flip = Math.cos(p * Math.PI * 0.6) < 0 ? -1 : 1;
      el.style.transform = `translate(${x}vw, ${y}vh) rotate(${rot}deg) scale(${1.15 * flip}, ${1.15 + Math.sin(time * 1.3) * 0.02})`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        ref={ref}
        src={wave}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-[scale] duration-700"
        style={{ mixBlendMode: "screen", willChange: "transform" }}
      />
    </div>
  );
}

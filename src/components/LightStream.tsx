import { useEffect, useRef } from "react";
import wave from "@/assets/light-wave.jpg";

/**
 * The Faest light wave, rendered from a still matching the brand sample.
 * One continuous image (no slicing, so no pixelation), edges feathered to
 * transparent so the navy never shows a seam. As you scroll it glides forward
 * and down, swelling thick -> thin -> thick, with colours drifting along.
 * No side-to-side sway.
 */
export function LightStream() {
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = img.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, s = window.scrollY;

    const loop = (t: number) => {
      s += (window.scrollY - s) * 0.08;
      const h = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - h);
      const prog = s / max;
      const phase = s * 0.004 + (reduce ? 0 : t * 0.0004);
      const k = Math.sin(phase); // thick <-> thin pulse
      const x = Math.sin(phase * 0.5) * 3; // forward glide in vw
      const y = (prog - 0.15) * h * 0.25;
      el.style.transform = `translate3d(${x}vw, ${y}px, 0) scale(1.08, ${1 + k * 0.18})`;
      el.style.filter = `brightness(${1 + k * 0.12}) hue-rotate(${Math.sin(phase * 0.6) * 14}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const mask =
    "radial-gradient(ellipse 60% 55% at 50% 50%, #000 45%, transparent 100%)";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ mixBlendMode: "screen" }}
    >
      <div
        ref={img}
        className="absolute -inset-[15%]"
        style={{
          backgroundImage: `url(${wave})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: mask,
          WebkitMaskImage: mask,
          willChange: "transform, filter",
        }}
      />
    </div>
  );
}

import { useEffect, useRef } from "react";
import wave from "@/assets/light-wave.jpg";

/**
 * The Faest light wave, rendered from a still matching the brand sample.
 * One continuous image with feathered edges (no seams, no pixelation).
 * Scroll (smoothed with lerp) swings it left and right across the screen,
 * pulses it thick/thin and slides the colours forward. Leans toward the mouse.
 * Reduced motion: static, redrawn only on scroll.
 */
export function LightStream() {
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = img.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, s = window.scrollY;
    let mx = 0, my = 0, tmx = 0, tmy = 0;

    const draw = (t: number) => {
      const h = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - h);
      const prog = s / max;
      const phase = s * 0.004 + (reduce ? 0 : t * 0.0004);
      const k = Math.sin(phase); // thick <-> thin
      const swing = Math.sin(prog * Math.PI * 4) * 11; // left/right in vw
      const x = swing + mx * 2.5;
      const y = (prog - 0.15) * h * 0.25 + my * 15;
      const tilt = mx * 1.5;
      el.style.transform = `translate3d(${x}vw, ${y}px, 0) rotate(${tilt}deg) scale(1.08, ${1 + k * 0.18})`;
      // colours slide forward with scroll (hue shift moves blue->teal->lime->orange)
      const hue = Math.sin(s * 0.0015 + (reduce ? 0 : t * 0.00015)) * 18;
      el.style.filter = `brightness(${1 + k * 0.12}) hue-rotate(${hue}deg)`;
    };

    const onMouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
    };

    if (reduce) {
      const onScroll = () => { s = window.scrollY; draw(0); };
      draw(0);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const loop = (t: number) => {
      s += (window.scrollY - s) * 0.08;
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMouse);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMouse); };
  }, []);

  const mask = "radial-gradient(ellipse 60% 55% at 50% 50%, #000 45%, transparent 100%)";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ mixBlendMode: "screen" }}>
      <div
        ref={img}
        className="absolute -inset-[20%]"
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

import { useEffect, useRef } from "react";
import wave from "@/assets/light-wave.jpg";
import colourMask from "@/assets/light-wave-colour-mask.png.asset.json";
import glowMask from "@/assets/light-wave-soft-glow-mask.png.asset.json";

/**
 * The Faest light wave, rendered from a still matching the brand sample.
 * One continuous image with feathered edges (no seams, no pixelation).
 * Scroll (smoothed with lerp) swings it left and right across the screen,
 * pulses it thick/thin and moves a continuous colour wash forward.
 * The wash recolours the still without moving or slicing its texture.
 * Reduced motion: static, redrawn only on scroll.
 */
export function LightStream() {
  const img = useRef<HTMLDivElement>(null);
  const colours = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = img.current;
    const colourLayer = colours.current;
    if (!el || !colourLayer) return;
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
      // A seamless gradient travels over the intact image, in the same scroll
      // direction as the thickness pulse. No hue rotation or resampled strips.
      colourLayer.style.backgroundPosition = `${s * 0.9}px 0`;
      el.style.filter = `brightness(${1 + k * 0.12})`;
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

  return (
    <div aria-hidden className="light-stream pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        ref={img}
        className="light-stream-wave absolute -inset-[20%]"
      >
        <div
          className="light-stream-texture absolute inset-0"
          style={{ backgroundImage: `url(${wave})`, maskImage: `url(${glowMask.url})`, WebkitMaskImage: `url(${glowMask.url})` }}
        />
        <div
          ref={colours}
          className="light-stream-colours absolute inset-0"
          style={{ maskImage: `url(${colourMask.url})`, WebkitMaskImage: `url(${colourMask.url})` }}
        />
      </div>
    </div>
  );
}

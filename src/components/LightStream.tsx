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

    // Scroll waypoints: [progress, x vw, y vh, rotate deg, scaleX, scaleY, opacity]
    // Wide ribbon at top -> tall curve at right -> sweeps to left -> low flat waves at bottom.
    const WP = [
      [0, 0, -8, 0, 1.08, 1, 1],
      [0.22, 28, 6, 68, 1.25, 0.9, 0.75],
      [0.45, -26, 14, -62, 1.25, 0.9, 0.7],
      [0.7, 18, 28, 12, 1.15, 0.85, 0.75],
      [1, 0, 38, 0, 1.2, 0.7, 0.9],
    ];
    const at = (p: number) => {
      let i = 0;
      while (i < WP.length - 2 && p > WP[i + 1]![0]!) i++;
      const a = WP[i]!, b = WP[i + 1]!;
      let f = Math.min(1, Math.max(0, (p - a[0]!) / (b[0]! - a[0]!)));
      f = f * f * (3 - 2 * f);
      return a.map((v, j) => v + (b[j]! - v) * f);
    };

    const draw = (t: number) => {
      const h = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - h);
      const prog = Math.min(1, s / max);
      const phase = s * 0.004 + (reduce ? 0 : t * 0.0004);
      const k = Math.sin(phase); // thick <-> thin
      const [, wx, wy, wr, sx, sy, op] = at(prog);
      const x = wx! + mx * 2.5;
      const y = wy! + my * 1.5;
      const tilt = wr! + mx * 1.5;
      el.style.transform = `translate3d(${x}vw, ${y}vh, 0) rotate(${tilt}deg) scale(${sx}, ${sy! * (1 + k * 0.15)})`;
      colourLayer.style.backgroundPosition = `${s * 0.9}px 0`;
      el.style.filter = `brightness(${1 + k * 0.12})`;
      el.style.opacity = String(op);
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

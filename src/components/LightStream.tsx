import { useEffect, useRef } from "react";
import wave from "@/assets/light-wave.jpg";

const STRIPS = 160;

/**
 * The Faest light wave, rendered from a still matching the brand sample.
 * The image is cut into thin vertical strips; a ripple travels through them
 * left to right as you scroll (a forward-moving snake), while the whole wave
 * glides down the page with scroll progress. No side-to-side sway.
 */
export function LightStream() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const strips = Array.from(root.children) as HTMLDivElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, s = window.scrollY, ar = 16 / 9;

    const layout = () => {
      const w = window.innerWidth, h = window.innerHeight;
      // cover sizing, slightly oversized so ripples never reveal edges
      const bh = Math.max(h * 1.6, (w * 1.1) / ar), bw = bh * ar;
      const ox = (w - bw) / 2, oy = (h - bh) / 2;
      const sw = Math.ceil(w / STRIPS);
      strips.forEach((el, i) => {
        el.style.left = `${i * sw}px`;
        el.style.width = `${sw + 2}px`;
        el.style.backgroundSize = `${bw}px ${bh}px`;
        el.style.backgroundPosition = `${ox - i * sw}px ${oy}px`;
      });
    };
    const img = new Image();
    img.onload = () => { ar = img.naturalWidth / img.naturalHeight; layout(); };
    img.src = wave;
    layout();

    const loop = (t: number) => {
      s += (window.scrollY - s) * 0.08;
      const h = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - h);
      const prog = s / max;
      // phase advances with scroll (and a slow idle crawl) => ripple moves forward
      const phase = s * 0.006 + (reduce ? 0 : t * 0.0006);
      const amp = h * 0.045;
      const descend = (prog - 0.15) * h * 0.25;
      // colours slide forward: each strip samples a ping-pong shifted column
      const w = window.innerWidth;
      const bh = Math.max(h * 1.6, (w * 1.1) / ar), bw = bh * ar, ox = (w - bw) / 2;
      const off = s * 0.0006 + (reduce ? 0 : t * 0.00002);
      strips.forEach((el, i) => {
        const u = i / (STRIPS - 1);
        const m = (((u - off) % 2) + 2) % 2;
        const src = m > 1 ? 2 - m : m;
        el.style.backgroundPositionX = `${ox - src * w}px`;
        const y = Math.sin(u * Math.PI * 2.2 - phase) * amp * (0.4 + u * 0.8);
        // thick -> thin -> thick pulse travelling forward with scroll
        const k = Math.sin(u * Math.PI * 3 - phase * 1.3);
        const sy = 1 + k * 0.32;
        const glow = 0.75 + (k + 1) * 0.25;
        el.style.transform = `translate3d(0, ${y + descend}px, 0) scaleY(${sy})`;
        el.style.opacity = `${Math.min(1, glow)}`;
        el.style.filter = `brightness(${0.85 + (k + 1) * 0.2})`;
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("resize", layout);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", layout); };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ mixBlendMode: "screen", filter: "blur(3px)" }}
    >
      {Array.from({ length: STRIPS }, (_, i) => (
        <div
          key={i}
          className="absolute top-0 h-full"
          style={{ backgroundImage: `url(${wave})`, backgroundRepeat: "no-repeat", willChange: "transform" }}
        />
      ))}
    </div>
  );
}

import { useEffect, useRef } from "react";

export function LightStream() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const style = getComputedStyle(document.documentElement);
    const colors = ["--primary", "--primary", "--teal", "--teal", "--olive", "--accent"]
      .map((token) => style.getPropertyValue(token).trim());
    let w = 0, h = 0, dpr = 1, raf = 0;
    let scroll = window.scrollY, target = scroll, mx = 0.5, smx = 0.5;
    const strands = Array.from({ length: 70 }, (_, i) => ({
      o: (i / 69 - 0.5) * 2,
      c: colors[i % colors.length] ?? colors[0] ?? style.color,
      ph: i * 2.39996,
      sp: 0.3 + (i % 7) * 0.1,
      a: 0.2 + (i % 5) * 0.07,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };
    const onScroll = () => {
      target = window.scrollY;
    };
    const onMove = (e: MouseEvent) => { mx = e.clientX / w; };

    const draw = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      // Travel along one continuous ribbon instead of moving a central pinch point.
      const wavelength = Math.max(h * 1.6, 1000);
      const frequency = Math.PI * 2 / wavelength;
      const amplitude = w * 0.29;
      const drift = reduce ? 0 : Math.sin(t * 0.00012) * 0.07;
      const center = w * 0.63 + (smx - 0.5) * w * 0.035;
      for (const s of strands) {
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const y = -h * 0.25 + (i / 160) * h * 1.5;
          const phase = (y + scroll * 0.7) * frequency - 0.9 + drift;
          const bend = Math.sin(phase);
          const slope = amplitude * frequency * Math.cos(phase);
          // Narrow at each turn; open into broad, overlapping strands between turns.
          const fan = 9 + Math.pow(Math.abs(Math.cos(phase)), 1.7) * Math.min(w * 0.16, 210);
          const ripple = Math.sin(phase * 2.4 + s.ph + t * 0.00025 * s.sp) * 8 * Math.abs(Math.cos(phase));
          const offset = s.o * fan + ripple;
          const normal = Math.sqrt(1 + slope * slope);
          const x = center + amplitude * bend + offset / normal;
          const py = y - offset * slope / normal;
          i ? ctx.lineTo(x, py) : ctx.moveTo(x, py);
        }
        // Soft bloom follows the actual curve, not a separate circular glow.
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `color-mix(in oklab, ${s.c} 3%, transparent)`;
        ctx.lineWidth = 20;
        ctx.stroke();
        ctx.strokeStyle = `color-mix(in oklab, ${s.c} ${s.a * 100}%, transparent)`;
        ctx.lineWidth = 0.8 + (s.o + 1) * 0.3;
        ctx.shadowBlur = 7;
        ctx.shadowColor = s.c;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };
    const loop = (t: number) => {
      scroll += (target - scroll) * 0.075;
      smx += (mx - smx) * 0.05;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize(); onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    if (reduce) draw(0); else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

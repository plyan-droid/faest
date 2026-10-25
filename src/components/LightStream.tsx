import { useEffect, useRef } from "react";

// Faest brand palette as RGB for canvas drawing (mirrors tokens in styles.css)
const COLORS = [
  [40, 130, 255],
  [40, 130, 255],
  [50, 200, 205],
  [50, 200, 205],
  [120, 180, 70],
  [255, 120, 50],
];

export function LightStream() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0;
    let prog = 0, target = 0, mx = 0.5, smx = 0.5;
    const strands = Array.from({ length: 70 }, (_, i) => ({
      o: (i / 69 - 0.5) * 2,
      c: COLORS[i % COLORS.length]!,
      ph: Math.random() * Math.PI * 2,
      sp: 0.3 + Math.random() * 0.7,
      a: 0.25 + Math.random() * 0.5,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - h;
      target = max > 0 ? window.scrollY / max : 0;
      if (reduce) { prog = target; draw(0); }
    };
    const onMove = (e: MouseEvent) => { mx = e.clientX / w; };

    const draw = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const tx = w * (0.5 + 0.28 * Math.sin(prog * Math.PI * 3)) + (smx - 0.5) * w * 0.08;
      const ty = h * 0.5;
      const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 220);
      g.addColorStop(0, "rgba(60,150,255,0.35)");
      g.addColorStop(1, "rgba(60,150,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(tx - 220, ty - 220, 440, 440);
      const spread = w * 0.75;
      for (const s of strands) {
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const y = (i / 40) * h;
          const d = (y - ty) / (h / 2);
          const fan = Math.pow(Math.abs(d), 1.6) * spread * 0.5 + 6;
          const wob = Math.sin(t * 0.0006 * s.sp + s.ph + d * 3) * 18 * Math.abs(d);
          const x = tx + s.o * fan + wob - d * w * 0.12 * Math.cos(prog * 4);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${s.a * 0.5})`;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgb(${s.c.join(",")})`;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };
    const loop = (t: number) => {
      prog += (target - prog) * 0.06;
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

import { useEffect, useRef } from "react";

export function LightStream() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;
    const style = getComputedStyle(document.documentElement);
    const colors = ["--primary", "--teal", "--olive", "--accent"]
      .map((token) => style.getPropertyValue(token).trim());
    let w = 0, h = 0, dpr = 1, raf = 0;
    let scroll = window.scrollY, target = scroll;
    let mx = 0.5, my = 0.5, smx = 0.5, smy = 0.5;
    let lastFrame = 0;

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
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX / w;
      my = e.clientY / h;
    };
    const onLeave = () => { mx = 0.5; my = 0.5; };

    const draw = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const time = reduce ? 0 : t * 0.00018;
      const travel = reduce ? 0 : scroll * 0.0012;
      const phase = time + travel;
      const gradient = ctx.createLinearGradient(0, h * 0.65, w, h * 0.2);
      [0.05, 0.4, 0.68, 0.95].forEach((stop, i) => {
        gradient.addColorStop(stop, colors[i] ?? style.color);
      });
      ctx.strokeStyle = gradient;

      // Asymmetric fan: narrow blue tail mid-left, upper edge flares to the top-right.
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const progress = reduce ? 0 : Math.min(1, scroll / maxScroll);
      const drift = Math.sin(progress * Math.PI * 2) * 0.07;
      const point = (u: number, offset: number, layer: number) => {
        const x = u * w;
        const flare = Math.pow(Math.max(0, u), 1.7);
        const center = h * (0.64 + drift - 0.1 * flare + Math.sin(u * 2.4 - phase * 1.6) * 0.035);
        const breath = Math.sin(u * 5.2 + phase * 2) * h * 0.012;
        const influence = Math.exp(-Math.pow((u - smx) / 0.22, 2));
        const cursor = reduce ? 0 : influence * (smy - 0.5) * h * 0.065;
        const spread = h * (0.012 + 0.5 * flare);
        const side = offset < 0 ? 1 : 0.32;
        const twist = Math.sin(u * 3.1 + phase * 0.8) * 0.18;
        const refraction = Math.sin(u * 9 + offset * 4 + phase * 2) * 2.4;
        return [x, center + breath + cursor + offset * side * spread * (1 + twist) + refraction + layer * (h * 0.03 * Math.sin(u * 4 + phase) - h * 0.03)];
      };
      const trace = (offset: number, layer: number) => {
        ctx.beginPath();
        for (let i = 0; i <= 112; i++) {
          const [x, y] = point(-0.08 + i / 112 * 1.16, offset, layer);
          if (x === undefined || y === undefined) continue;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      };

      // A translucent body and an echo layer give the fine lines glass-like depth.
      for (let layer = 1; layer >= 0; layer--) {
        ctx.filter = "blur(10px)";
        ctx.globalAlpha = layer ? 0.006 : 0.012;
        ctx.lineWidth = 14;
        for (let i = 0; i < 32; i++) {
          trace((i / 31 - 0.5) * 2, layer);
          ctx.stroke();
        }
        ctx.filter = "none";
        ctx.lineWidth = 0.65;
        for (let i = 0; i < 160; i++) {
          const offset = (i / 159 - 0.5) * 2;
          const falloff = Math.pow(1 - Math.abs(offset), 1.8);
          ctx.globalAlpha = (layer ? 0.012 : 0.025) + falloff * (layer ? 0.028 : 0.065);
          trace(offset, layer);
          ctx.stroke();
        }
        // Restrained polished reflections, rather than bright wireframe edges.
        ctx.strokeStyle = style.getPropertyValue("--foreground").trim();
        ctx.globalAlpha = layer ? 0.025 : 0.1;
        ctx.lineWidth = 0.8;
        trace(-0.68, layer);
        ctx.stroke();
        ctx.strokeStyle = gradient;
      }
      ctx.globalAlpha = 1;
    };
    const loop = (t: number) => {
      if (t - lastFrame >= 30) {
        scroll += (target - scroll) * 0.1;
        smx += (mx - smx) * 0.08;
        smy += (my - smy) * 0.08;
        draw(t);
        lastFrame = t;
      }
      raf = requestAnimationFrame(loop);
    };
    const onMotion = () => {
      reduce = motion.matches;
      cancelAnimationFrame(raf);
      if (reduce) draw(0); else raf = requestAnimationFrame(loop);
    };

    resize(); onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    motion.addEventListener("change", onMotion);
    if (reduce) draw(0); else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

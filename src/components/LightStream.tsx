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

      // One soft S-shaped light wave: filled glowing bands, no visible strands.
      const spine = (u: number) => {
        const s = Math.sin(u * Math.PI * 1.5 - 0.6 + phase);
        const influence = Math.exp(-Math.pow((u - smx) / 0.25, 2));
        const cursor = reduce ? 0 : influence * (smy - 0.5) * h * 0.06;
        return h * (0.55 - 0.26 * s) + Math.sin(u * 4 + time * 3) * h * 0.012 + cursor;
      };
      const thickness = (u: number) => h * (0.035 + 0.11 * Math.pow(Math.max(0, u), 1.5));
      const band = (scale: number, shift: number) => {
        const N = 90;
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const u = -0.1 + (i / N) * 1.2;
          ctx.lineTo(u * w, spine(u) - thickness(u) * scale + shift * thickness(u));
        }
        for (let i = N; i >= 0; i--) {
          const u = -0.1 + (i / N) * 1.2;
          ctx.lineTo(u * w, spine(u) + thickness(u) * scale * 0.45 + shift * thickness(u));
        }
        ctx.closePath();
      };
      ctx.fillStyle = gradient;
      // Wide outer haze, mid glow, then a bright glassy core.
      const passes: [number, number, number, number][] = [
        [2.2, 60, 0.18, 0], [1.3, 30, 0.28, 0.1], [0.7, 14, 0.4, 0], [0.25, 5, 0.7, -0.15],
      ];
      for (const [scale, blur, alpha, shift] of passes) {
        ctx.filter = `blur(${blur}px)`;
        ctx.globalAlpha = alpha;
        band(scale, shift);
        ctx.fill();
      }
      // Thin specular highlight along the top edge.
      ctx.filter = "blur(2px)";
      ctx.strokeStyle = style.getPropertyValue("--foreground").trim();
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const u = -0.1 + (i / 90) * 1.2;
        ctx.lineTo(u * w, spine(u) - thickness(u) * 0.35);
      }
      ctx.stroke();
      ctx.filter = "none";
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

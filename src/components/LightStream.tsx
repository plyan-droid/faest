import { useEffect, useRef } from "react";

/**
 * One soft, horizontal aurora ribbon (like the Faest hero): a thin blue tail on
 * the left that widens and lifts toward the right, shifting blue → teal → lime → amber.
 * Scrolling moves an S-shaped bend along it. Colours come from CSS tokens.
 * Blur is applied with CSS filters (canvas ctx.filter is unsupported in Safari).
 * Each layer is a single filled shape, so nothing stacks into hard masses.
 */
export function LightStream() {
  const glowRef = useRef<HTMLCanvasElement>(null);
  const coreRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const glow = glowRef.current, core = coreRef.current;
    if (!glow || !core) return;
    const gctx = glow.getContext("2d"), cctx = core.getContext("2d");
    if (!gctx || !cctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;
    const style = getComputedStyle(document.documentElement);
    const colors = ["--primary", "--teal", "--olive", "--accent"].map((t) => style.getPropertyValue(t).trim());
    const white = style.getPropertyValue("--foreground").trim();
    const GLOW_SCALE = 0.4;
    let w = 0, h = 0, dpr = 1, raf = 0, last = 0;
    let scroll = window.scrollY, target = scroll;
    let mx = 0.5, my = 0.5, smx = 0.5, smy = 0.5;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      glow.width = Math.ceil(w * GLOW_SCALE); glow.height = Math.ceil(h * GLOW_SCALE);
      gctx.setTransform(GLOW_SCALE, 0, 0, GLOW_SCALE, 0, 0);
      core.width = w * dpr; core.height = h * dpr;
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const grad = (c: CanvasRenderingContext2D) => {
      const g = c.createLinearGradient(0, 0, w, 0);
      [0.08, 0.4, 0.68, 0.95].forEach((s, i) => g.addColorStop(s, colors[i] ?? white));
      return g;
    };

    const draw = (t: number) => {
      const time = reduce ? 0 : t * 0.0004;
      const phase = (scroll / h) * Math.PI; // S bend travels as you scroll
      const N = 80;
      const mid: number[] = [], th: number[] = [], xs: number[] = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const x = -w * 0.05 + u * w * 1.1;
        const s = Math.sin(u * Math.PI * 1.5 - phase + Math.sin(time) * 0.3);
        const lean = Math.exp(-Math.pow((u - smx) / 0.2, 2)) * (smy - 0.5) * h * 0.08;
        mid.push(h * (0.62 - 0.22 * u) + s * h * 0.12 + Math.sin(u * 5 + time * 2) * h * 0.012 + lean);
        th.push(h * (0.012 + 0.16 * Math.pow(u, 1.6)) * (0.85 + 0.15 * Math.sin(time * 1.5 + u * 3)));
        xs.push(x);
      }
      const band = (c: CanvasRenderingContext2D, k: number, dy = 0) => {
        c.beginPath();
        for (let i = 0; i <= N; i++) { const y = mid[i]! - th[i]! * k + dy; i ? c.lineTo(xs[i]!, y) : c.moveTo(xs[i]!, y); }
        for (let i = N; i >= 0; i--) c.lineTo(xs[i]!, mid[i]! + th[i]! * k * 0.6 + dy);
        c.closePath();
        c.fill();
      };

      gctx.clearRect(0, 0, w, h);
      gctx.fillStyle = grad(gctx);
      gctx.globalAlpha = 0.32; band(gctx, 1.5);
      gctx.globalAlpha = 0.6; band(gctx, 0.8);
      gctx.globalAlpha = 0.9; band(gctx, 0.35);
      gctx.globalAlpha = 1;

      cctx.clearRect(0, 0, w, h);
      cctx.fillStyle = grad(cctx);
      cctx.globalAlpha = 0.95; band(cctx, 0.16);
      cctx.globalCompositeOperation = "lighter";
      cctx.globalAlpha = 0.6; band(cctx, 0.08);
      cctx.fillStyle = white;
      cctx.globalAlpha = 0.35; band(cctx, 0.025);
      cctx.globalCompositeOperation = "source-over";
      cctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (t - last >= 30) {
        scroll += (target - scroll) * 0.1;
        smx += (mx - smx) * 0.06;
        smy += (my - smy) * 0.06;
        draw(t);
        last = t;
      }
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => { target = window.scrollY; if (reduce) { scroll = target; draw(0); } };
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "touch") { mx = e.clientX / w; my = e.clientY / h; } };
    const onLeave = () => { mx = 0.5; my = 0.5; };
    const onMotion = () => {
      reduce = motion.matches;
      cancelAnimationFrame(raf);
      if (reduce) draw(0); else raf = requestAnimationFrame(loop);
    };

    resize();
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

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={glowRef} className="absolute inset-0 h-full w-full" style={{ filter: "blur(28px) saturate(1.4) brightness(1.2)" }} />
      <canvas ref={coreRef} className="absolute inset-0 h-full w-full" style={{ filter: "blur(3px) saturate(1.3)", mixBlendMode: "screen" }} />
    </div>
  );
}

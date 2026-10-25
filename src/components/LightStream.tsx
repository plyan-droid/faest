import { useEffect, useRef } from "react";

/**
 * A soft, glowing aurora wave that winds down the page like an S:
 * it swings to the left (one "C"), then to the right (another "C"), and so on.
 * Scrolling moves you along the winding path. Colours come from CSS tokens.
 * Blur is done with CSS filters on the canvases (canvas ctx.filter is not
 * supported in Safari), and each layer is one filled ribbon so nothing stacks up.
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

    // x position (0..1) of the winding path at a given page height.
    const pathX = (docY: number, time: number) => {
      const half = h * 0.48;
      const a = (Math.PI * (docY - h * 0.38)) / half;
      return 0.5 + 0.66 * Math.cos(a + Math.sin(time) * 0.12) + Math.sin((docY / h) * 3 + time * 2) * 0.015;
    };

    const grad = (c: CanvasRenderingContext2D) => {
      const g = c.createLinearGradient(0, 0, w, 0);
      [0.02, 0.38, 0.66, 0.98].forEach((stop, i) => g.addColorStop(stop, colors[i] ?? white));
      return g;
    };

    const draw = (t: number) => {
      const time = reduce ? 0 : t * 0.00025;
      const pts: { x: number; y: number; f: number }[] = [];
      for (let sy = -h * 0.3; sy <= h * 1.3; sy += 6) {
        const xf = pathX(sy + scroll, time);
        const pull = reduce ? 0 : Math.exp(-Math.pow((sy / h - smy) / 0.25, 2)) * (smx - 0.5) * 0.06;
        pts.push({ x: (xf + pull) * w, y: sy, f: Math.min(Math.max(xf, 0), 1) });
      }

      // one filled ribbon: thin on the blue (left) side, wide on the amber side
      const ribbon = (c: CanvasRenderingContext2D, width: number, dy: number) => {
        const top: [number, number][] = [], bot: [number, number][] = [];
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
          if (!p || !a || !b) continue;
          const dx = b.x - a.x, dyy = b.y - a.y, len = Math.hypot(dx, dyy) || 1;
          const nx = -dyy / len, ny = dx / len;
          const half = (width * (0.35 + 1.1 * p.f)) / 2;
          top.push([p.x + nx * half, p.y + ny * half + dy]);
          bot.push([p.x - nx * half, p.y - ny * half + dy]);
        }
        c.beginPath();
        top.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        for (let i = bot.length - 1; i >= 0; i--) { const q = bot[i]; if (q) c.lineTo(q[0], q[1]); }
        c.closePath();
        c.fill();
      };
      const line = (c: CanvasRenderingContext2D) => {
        c.beginPath();
        pts.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
        c.stroke();
      };

      // soft glow (blurred by CSS)
      gctx.clearRect(0, 0, w, h);
      gctx.globalCompositeOperation = "lighter";
      gctx.fillStyle = grad(gctx);
      const layers: [number, number, number][] = [
        [h * 0.36, 0.1, -h * 0.06],
        [h * 0.2, 0.18, -h * 0.02],
        [h * 0.1, 0.3, 0],
        [h * 0.045, 0.45, 0],
      ];
      for (const [width, alpha, dy] of layers) { gctx.globalAlpha = alpha; ribbon(gctx, width, dy); }
      gctx.globalAlpha = 1;

      // bright core and thin highlight (lightly blurred by CSS)
      cctx.clearRect(0, 0, w, h);
      cctx.globalCompositeOperation = "lighter";
      cctx.fillStyle = grad(cctx);
      cctx.globalAlpha = 0.55;
      ribbon(cctx, h * 0.016, 0);
      cctx.strokeStyle = white;
      cctx.globalAlpha = 0.3;
      cctx.lineWidth = 1.5;
      line(cctx);
      cctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (t - last >= 30) {
        scroll += (target - scroll) * 0.12;
        smx += (mx - smx) * 0.08;
        smy += (my - smy) * 0.08;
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
      <canvas ref={glowRef} className="absolute inset-0 h-full w-full" style={{ filter: "blur(26px)" }} />
      <canvas ref={coreRef} className="absolute inset-0 h-full w-full" style={{ filter: "blur(3px)" }} />
    </div>
  );
}

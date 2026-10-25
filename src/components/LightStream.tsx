import { useEffect, useRef } from "react";

/**
 * A soft, glowing aurora wave that winds down the page like an S:
 * it swings to the left (one "C"), then to the right (another "C"), and so on.
 * Scrolling moves you along the winding path. Colours come from CSS tokens.
 */
export function LightStream() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    if (!octx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;
    const style = getComputedStyle(document.documentElement);
    const colors = ["--primary", "--teal", "--olive", "--accent"].map((t) => style.getPropertyValue(t).trim());
    const white = style.getPropertyValue("--foreground").trim();
    const SCALE = 0.35; // offscreen resolution for soft glow
    let w = 0, h = 0, dpr = 1, raf = 0, last = 0;
    let scroll = window.scrollY, target = scroll;
    let mx = 0.5, my = 0.5, smx = 0.5, smy = 0.5;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      off.width = Math.ceil(w * SCALE); off.height = Math.ceil(h * SCALE);
      if (reduce) draw(0);
    };

    // x position (0..1) of the winding path at a given page height.
    const pathX = (docY: number, time: number) => {
      const half = h * 0.48; // distance between a left turn and a right turn
      const a = Math.PI * (docY - h * 0.38) / half;
      return 0.5 + 0.66 * Math.cos(a + Math.sin(time) * 0.12) + Math.sin(docY / h * 3 + time * 2) * 0.015;
    };

    const draw = (t: number) => {
      const time = reduce ? 0 : t * 0.00025;
      // build the visible part of the path in screen space
      const pts: [number, number, number][] = [];
      for (let sy = -h * 0.3; sy <= h * 1.3; sy += 8) {
        const docY = sy + scroll;
        const xf = pathX(docY, time);
        const pull = reduce ? 0 : Math.exp(-Math.pow((sy / h - smy) / 0.25, 2)) * (smx - 0.5) * 0.06;
        pts.push([(xf + pull) * w, sy, Math.min(Math.max(xf, 0), 1)]);
      }

      const grad = (c: CanvasRenderingContext2D, s: number) => {
        const g = c.createLinearGradient(0, 0, w * s, 0);
        [0.02, 0.38, 0.66, 0.98].forEach((stop, i) => g.addColorStop(stop, colors[i] ?? white));
        return g;
      };
      const stroke = (c: CanvasRenderingContext2D, s: number, width: number, dy: number) => {
        // draw in short pieces so the band is thin on the blue (left) side and wide on the amber side
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i];
          if (!a || !b) continue;
          const [x0, y0] = a;
          const [x1, y1, f] = b;
          c.lineWidth = width * s * (0.35 + 1.1 * f);
          c.beginPath();
          c.moveTo(x0 * s, (y0 + dy) * s);
          c.lineTo(x1 * s, (y1 + dy) * s);
          c.stroke();
        }
      };

      // soft glow layers, drawn small then blurred up
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.globalCompositeOperation = "source-over";
      octx.clearRect(0, 0, off.width, off.height);
      octx.globalCompositeOperation = "lighter";
      octx.lineCap = "round";
      octx.strokeStyle = grad(octx, SCALE);
      const layers: [number, number, number][] = [
        [h * 0.42, 0.12, -h * 0.08], // wide aurora veil fanning upward
        [h * 0.24, 0.22, -h * 0.03],
        [h * 0.12, 0.4, 0],
        [h * 0.05, 0.7, 0],
      ];
      for (const [width, alpha, dy] of layers) {
        octx.globalAlpha = alpha;
        stroke(octx, SCALE, width, dy);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = "blur(28px)";
      ctx.drawImage(off, 0, 0, w, h);
      ctx.filter = "blur(8px)";
      ctx.globalAlpha = 0.8;
      ctx.drawImage(off, 0, 0, w, h);

      // bright luminous core and a thin hot highlight
      ctx.lineCap = "round";
      ctx.filter = "blur(4px)";
      ctx.strokeStyle = grad(ctx, 1);
      ctx.globalAlpha = 0.85;
      stroke(ctx, 1, h * 0.018, 0);
      ctx.filter = "blur(1.5px)";
      ctx.strokeStyle = white;
      ctx.globalAlpha = 0.35;
      stroke(ctx, 1, 2.2, 0);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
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

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

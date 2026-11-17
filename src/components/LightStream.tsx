import { useEffect, useRef } from "react";

/**
 * The Faest light stream: a ribbon of fine light strands that runs down the
 * whole page behind the content, drawn on canvas in the brand colours.
 * The ribbon meanders and twists (strands gather into a bright knot, then fan
 * out again), drifts up with the page at a slower rate, and pulses of light
 * travel down every strand, faster while scrolling. Stretches of it fall out
 * of focus into a soft glow, and it leans towards the mouse pointer.
 * It keeps clear of the copy: beside each heading block it bends away to the
 * emptier side, and where there is no room it fades its strands to a glow.
 * Reduced motion: a still ribbon that only follows the scroll position.
 */

const TOKENS = [
  ["--primary", "#2f7df6"],
  ["--teal", "#33c9c4"],
  ["--olive", "#8fc93a"],
  ["--accent", "#f98a3c"],
] as const;
const ORDER = [0, 1, 2, 3, 2, 1]; // palette order along the stream, looping
const HUE = 0.42; // screens of stream per colour step
const DRIFT = 0.55; // screens the stream moves up per screen scrolled
const FLOW = 0.7; // px the pulses travel down per px scrolled
const POINTS = 64; // samples along each strand
const STOPS = 16; // colour stops down the screen
const GLOW_SCALE = 1 / 6; // the soft glow is drawn small, then blurred up
const HEADINGS = "main h1, main h2"; // the stream steers clear of the copy block around each of these
const BODY = "main h3, main p, main blockquote"; // other copy only dims the stream behind it
const SHIELDED = ".card-premium"; // copy on its own frosted panel needs no help

type Box = { l: number; r: number; t: number; b: number };
// Text boxes are relative to the block. `steer` blocks push the stream aside, towards `right` or left.
type Copy = { el: Element; steer: boolean; right: boolean; texts: Box[] };

type Strand = {
  o: number; // position across the ribbon, -1..1
  lean: number;
  alpha: number;
  period: number; // px between pulses
  tail: number; // px length of a pulse
  speed: number; // px per ms
  start: number;
  accent: boolean; // drawn two colour steps ahead of its neighbours
  dotted: boolean; // also carries a run of fine travelling dots
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (from: number, to: number, v: number) => {
  const f = clamp((v - from) / (to - from));
  return f * f * (3 - 2 * f);
};

// Shape of the stream, in screens measured down its length.
const centre = (y: number) => 0.62 + 0.22 * Math.sin(y * 1.6 + 1.35) + 0.06 * Math.sin(y * 3.7 + 1);
const twist = (y: number, t: number) => y * 2 + 0.47 - t * 0.00004;
const focus = (y: number) => ease(0.2, 0.65, 0.5 + 0.5 * Math.sin(y * 1.9 + 1));

function makeStrands(count: number): Strand[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, (_, i) => {
    const u = (i / (count - 1)) * 2 - 1;
    return {
      o: 0.45 * u + 0.55 * u ** 3 + (rnd() - 0.5) * 0.04, // denser towards the middle
      lean: (rnd() - 0.5) * 0.5,
      alpha: 0.35 + rnd() * 0.65,
      period: 320 + rnd() * 360,
      tail: 110 + rnd() * 170,
      speed: 0.03 + rnd() * 0.05,
      start: rnd() * 700,
      accent: i % 6 === 3,
      dotted: i % 3 === 1,
    };
  });
}

export function LightStream() {
  const strandsRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const strandsCanvas = strandsRef.current;
    const glowCanvas = glowRef.current;
    const ctx = strandsCanvas?.getContext("2d");
    const glow = glowCanvas?.getContext("2d");
    const probe = document.createElement("canvas").getContext("2d");
    if (!strandsCanvas || !glowCanvas || !ctx || !glow || !probe) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Brand tokens resolved to RGB so they can be blended along the stream.
    const css = getComputedStyle(document.documentElement);
    const palette = TOKENS.map(([token, fallback]) => {
      probe.fillStyle = fallback;
      probe.fillStyle = css.getPropertyValue(token).trim() || fallback;
      probe.fillRect(0, 0, 1, 1);
      return probe.getImageData(0, 0, 1, 1).data;
    });
    const tint = (y: number, shift: number) => {
      const p = (((y / HUE + shift) % 6) + 6) % 6;
      const i = Math.floor(p);
      const a = palette[ORDER[i]!]!;
      const b = palette[ORDER[(i + 1) % 6]!]!;
      const f = p - i;
      return [0, 1, 2].map((c) => Math.round(a[c]! + (b[c]! - a[c]!) * f)).join(",");
    };

    let w = 0,
      h = 0,
      dpr = 1,
      spread = 0;
    let strands: Strand[] = [];
    let raf = 0,
      s = window.scrollY,
      born = 0;
    let px = 0,
      py = 0,
      tpx = 0,
      tpy = 0,
      pull = 0,
      tpull = 0;
    const cx = new Float32Array(POINTS + 1);
    const half = new Float32Array(POINTS + 1);
    const turn = new Float32Array(POINTS + 1);
    const along = new Float32Array(POINTS + 1);
    const veil = new Float32Array(POINTS + 1); // how much of the ribbon sits on copy at each sample
    let copy: Copy[] = [];
    const near: (Box & { steer: boolean; right: boolean })[] = [];

    // Where the copy is, measured once per layout.
    const measure = () => {
      const blocks = new Set<Element>();
      document.querySelectorAll(HEADINGS).forEach((el) => blocks.add(el.closest(".reveal") ?? el));
      const steering = blocks.size;
      document.querySelectorAll(BODY).forEach((el) => {
        if (el.closest(SHIELDED) || [...blocks].some((block) => block.contains(el))) return;
        blocks.add(el);
      });
      const range = document.createRange();
      copy = [...blocks].map((el, index) => {
        const box = el.getBoundingClientRect();
        const steer = index < steering;
        const own = steer && !el.matches("h1, h2") ? [...el.querySelectorAll("h1, h2, p")] : [el];
        const texts: Box[] = [];
        let left = Infinity,
          right = -Infinity;
        for (const text of own) {
          range.selectNodeContents(text);
          const q = range.getBoundingClientRect();
          if (!q.width) continue;
          left = Math.min(left, q.left);
          right = Math.max(right, q.right);
          texts.push({
            l: q.left - box.left,
            r: q.right - box.left,
            t: q.top - box.top,
            b: q.bottom - box.top,
          });
        }
        return { el, steer, right: window.innerWidth - right >= left, texts };
      });
    };

    const draw = (t: number) => {
      const y0 = (s / h) * DRIFT; // how far down the stream the top of the screen is
      const top = -0.12 * h,
        span = 1.24 * h;
      const speed = clamp(Math.abs(window.scrollY - s) / h);
      const grow = reduce ? 2 : -0.1 + 1.7 * ease(0, 2200, t - born); // the stream pours in from the top on load
      // Calmer behind body copy than behind the hero, and on narrow screens where it sits under the text.
      const dim = (1 - 0.3 * ease(0.2, 1, s / h)) * (w < 640 ? 0.75 : 1);

      // Copy on or near the screen, in screen coordinates.
      near.length = 0;
      for (const { el, steer, right, texts } of copy) {
        const box = el.getBoundingClientRect();
        if (box.bottom < -0.6 * h || box.top > 1.6 * h) continue;
        for (const q of texts) {
          const l = box.left + q.l;
          const t = box.top + q.t;
          near.push({ l, r: box.left + q.r, t, b: box.top + q.b, steer, right });
        }
      }

      for (let j = 0; j <= POINTS; j++) {
        const y = top + (span * j) / POINTS;
        const d = y0 + y / h;
        const reach = spread * (1 + 0.25 * Math.sin(d * 0.9 + 0.5));
        let x = centre(d) * w;
        let cover = 0;
        for (const q of near) {
          if (!q.steer) continue;
          const gap = Math.max(q.t - 30 - y, y - q.b - 30, 0); // px above or below this text
          const beside = 1 - ease(0, 0.5 * h, gap);
          // Bend away to the emptier side of the block, as far as the screen allows.
          const clear = reach * 0.85 + 28;
          const goal = q.right ? Math.min(q.r + clear, w * 0.9) : Math.max(q.l - clear, w * 0.1);
          if (q.right ? x < goal : x > goal) x += (goal - x) * beside;
        }
        // Whatever still lies on copy gets veiled.
        for (const q of near) {
          const gap = Math.max(q.t - 30 - y, y - q.b - 30, 0);
          const lap = Math.min(x + reach * 0.8, q.r + 12) - Math.max(x - reach * 0.8, q.l - 12);
          cover = Math.max(cover, clamp(lap / (reach * 1.6)) * (1 - ease(0, 0.14 * h, gap)));
        }
        cx[j] = x;
        half[j] = reach;
        turn[j] = twist(d, reduce ? 0 : t);
        along[j] = d;
        veil[j] = ease(0.1, 0.7, cover);
      }
      // Round off the swerves so the ribbon never kinks, then lean towards the pointer.
      for (let pass = 0; pass < 8; pass++) {
        let before = cx[0]!;
        for (let j = 1; j < POINTS; j++) {
          const here = cx[j]!;
          cx[j] = (before + 2 * here + cx[j + 1]!) / 4;
          before = here;
        }
      }
      for (let j = 0; j <= POINTS; j++) {
        const y = top + (span * j) / POINTS;
        const bend = pull * 0.14 * Math.exp(-(((y - py) / (0.22 * h)) ** 2));
        cx[j] = cx[j]! + (px - cx[j]!) * bend;
      }
      const trace = (o: number, lean: number, i: number) => {
        const path = new Path2D();
        for (let j = 0; j <= POINTS; j++) {
          const wobble =
            spread * 0.03 * Math.sin(along[j]! * 3.1 + i * 1.7 + (reduce ? 0 : t * 0.0005));
          const x = cx[j]! + half[j]! * o * Math.cos(turn[j]! + o * 0.55 + lean) + wobble;
          const y = top + (span * j) / POINTS;
          if (j) path.lineTo(x, y);
          else path.moveTo(x, y);
        }
        return path;
      };
      // `hide` is how much of the light is taken away where the ribbon lies on copy.
      const paint = (
        c: CanvasRenderingContext2D,
        shift: number,
        hide: number,
        alpha: (d: number) => number,
      ) => {
        const g = c.createLinearGradient(0, top, 0, top + span);
        for (let i = 0; i <= STOPS; i++) {
          const y = top + (span * i) / STOPS;
          const d = y0 + y / h;
          const veiled = 1 - hide * veil[Math.round((i / STOPS) * POINTS)]!;
          const a = alpha(d) * veiled * clamp((grow - y / h) / 0.35) * dim;
          g.addColorStop(i / STOPS, `rgba(${tint(d, shift)},${a.toFixed(3)})`);
        }
        return g;
      };

      // Soft glow: a few broad strokes on the small canvas, blurred by CSS.
      glow.setTransform(GLOW_SCALE, 0, 0, GLOW_SCALE, 0, 0);
      glow.clearRect(0, 0, w, h);
      glow.globalCompositeOperation = "lighter";
      glow.lineCap = glow.lineJoin = "round";
      glow.strokeStyle = paint(glow, 0, 0.55, (d) => 0.55 + 0.3 * (1 - focus(d)));
      glow.lineWidth = spread * 0.42;
      glow.globalAlpha = 0.2;
      for (let i = 0; i < 7; i++) glow.stroke(trace(-0.8 + (1.6 * i) / 6, 0, i));
      glow.lineWidth = spread * 0.14; // brighter core, strongest where the strands gather
      glow.globalAlpha = 0.38;
      for (let i = 0; i < 3; i++) glow.stroke(trace(-0.3 + 0.3 * i, 0, i));

      // Strands: a faint line each, plus pulses with a bright head travelling down it.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineJoin = "round";
      const sharp = (d: number) => 0.3 + 0.7 * focus(d);
      const main = paint(ctx, 0, 0.85, sharp);
      const accent = paint(ctx, 2, 0.85, sharp);
      const lift = 1 + speed * 0.6;
      strands.forEach((st, i) => {
        const path = trace(st.o, st.lean, i);
        const offset = st.start - (reduce ? 0 : t * st.speed) - s * FLOW;
        ctx.strokeStyle = st.accent ? accent : main;
        ctx.setLineDash([]);
        ctx.lineWidth = 1;
        ctx.globalAlpha = Math.min(1, st.alpha * 0.5 * lift);
        ctx.stroke(path);
        ctx.setLineDash([st.tail, st.period - st.tail]);
        ctx.lineDashOffset = offset;
        ctx.globalAlpha = Math.min(1, st.alpha * 0.55 * lift);
        ctx.stroke(path);
        ctx.setLineDash([7, st.period - 7]);
        ctx.lineDashOffset = offset - st.tail + 7;
        ctx.lineWidth = 1.7;
        ctx.globalAlpha = Math.min(1, 0.85 * lift);
        ctx.stroke(path);
        if (!st.dotted) return;
        ctx.setLineDash([1.5, 6.5]);
        ctx.lineDashOffset = offset * 0.6;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = Math.min(1, st.alpha * 0.7 * lift);
        ctx.stroke(path);
      });
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      strandsCanvas.width = Math.round(w * dpr);
      strandsCanvas.height = Math.round(h * dpr);
      glowCanvas.width = Math.ceil(w * GLOW_SCALE);
      glowCanvas.height = Math.ceil(h * GLOW_SCALE);
      spread = Math.min(w, h) * 0.24;
      strands = makeStrands(w < 640 ? 64 : 120);
      measure();
      if (reduce) draw(0);
    };
    resize();
    window.addEventListener("resize", resize);
    let live = true;
    void document.fonts.ready.then(() => live && resize()); // text boxes shift once the web fonts load

    if (reduce) {
      const onScroll = () => {
        s = window.scrollY;
        draw(0);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        live = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", resize);
      };
    }

    const onMouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tpx = e.clientX;
      tpy = e.clientY;
      tpull = 1;
    };
    const onLeave = () => (tpull = 0);
    const loop = (t: number) => {
      born ||= t;
      s += (window.scrollY - s) * 0.12;
      px += (tpx - px) * 0.06;
      py += (tpy - py) * 0.06;
      pull += (tpull - pull) * 0.04;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMouse);
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMouse);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="light-stream pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <canvas ref={glowRef} className="light-stream-glow absolute inset-0 h-full w-full" />
      <canvas ref={strandsRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

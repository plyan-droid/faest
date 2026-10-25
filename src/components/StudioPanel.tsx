import { useRef, useState, type PointerEvent } from "react";

type Node = { id: number; title: string; sub: string; tag: string; x: number; y: number };

const INITIAL: Node[] = [
  { id: 1, title: "New order", sub: "shopify", tag: "TRIGGER", x: 16, y: 90 },
  { id: 2, title: "Total over S$500", sub: "condition", tag: "IF", x: 190, y: 20 },
  { id: 3, title: "Send to packing", sub: "google sheets", tag: "DO", x: 190, y: 170 },
  { id: 4, title: "Ask ops lead", sub: "approval · slack", tag: "WAIT", x: 370, y: 90 },
];
const EDGES: [number, number][] = [[1, 2], [1, 3], [2, 4]];
const RUNS = [
  ["20:31:04", "order #4821 · S$1,240", "waiting"],
  ["20:30:52", "order #4820 · S$88", "142 ms"],
  ["20:30:17", "order #4819 · S$312", "118 ms"],
];

export function StudioPanel() {
  const wrap = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -10, sx: 50, sy: 40 });
  const [nodes, setNodes] = useState(INITIAL);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    setTilt({ ry: (px - 0.5) * 28, rx: -(py - 0.5) * 24, sx: px * 100, sy: py * 100 });
  };

  const canvasRef = useRef<HTMLDivElement>(null);
  const startDrag = (e: PointerEvent, n: Node) => {
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const r = canvasRef.current!.getBoundingClientRect();
    drag.current = { id: n.id, dx: e.clientX - r.left - n.x, dy: e.clientY - r.top - n.y };
  };
  const moveDrag = (e: PointerEvent) => {
    if (!drag.current) return;
    const r = canvasRef.current!.getBoundingClientRect();
    const { id, dx, dy } = drag.current;
    setNodes((ns) => ns.map((n) => n.id === id
      ? { ...n, x: Math.max(0, Math.min(r.width - 150, e.clientX - r.left - dx)), y: Math.max(0, Math.min(r.height - 64, e.clientY - r.top - dy)) }
      : n));
  };

  const get = (id: number) => nodes.find((n) => n.id === id)!;

  return (
    <div ref={wrap} onPointerMove={onMove} onPointerLeave={() => setTilt({ rx: 6, ry: -10, sx: 50, sy: 40 })} style={{ perspective: 1400 }}>
      <div
        className="glass relative overflow-hidden rounded-[18px] shadow-glow transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: `radial-gradient(400px circle at ${tilt.sx}% ${tilt.sy}%, color-mix(in oklab, var(--primary) 35%, transparent), transparent 60%)` }} />
        <div className="relative flex items-center justify-between border-b border-border px-4 py-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-foreground">order-approval.flow</span>
            <span className="rounded border border-border px-1.5 text-muted-foreground">v12</span>
          </div>
          <span className="text-accent">● live</span>
        </div>
        <div ref={canvasRef} onPointerMove={moveDrag} onPointerUp={() => (drag.current = null)} className="dot-grid relative h-[260px] touch-none">
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="edge" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--teal)" /></linearGradient>
            </defs>
            {EDGES.map(([a, b]) => {
              const A = get(a), B = get(b);
              const x1 = A.x + 150, y1 = A.y + 32, x2 = B.x, y2 = B.y + 32, mx = (x1 + x2) / 2;
              return <path key={`${a}-${b}`} d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`} fill="none" stroke="url(#edge)" strokeWidth="1.5" strokeDasharray="5 5" />;
            })}
          </svg>
          {nodes.map((n) => (
            <div key={n.id} onPointerDown={(e) => startDrag(e, n)}
              className="glass absolute w-[150px] cursor-grab select-none rounded-xl px-3 py-2 active:cursor-grabbing"
              style={{ left: n.x, top: n.y }}>
              <div className="font-mono text-[10px] tracking-wider text-primary">{n.tag}</div>
              <div className="text-sm font-medium text-foreground">{n.title}</div>
              <div className="font-mono text-[11px] text-muted-foreground">{n.sub}</div>
            </div>
          ))}
          <span className="absolute bottom-2 right-3 font-mono text-[10px] text-muted-foreground">drag the steps</span>
        </div>
        <div className="relative border-t border-border px-4 py-3">
          <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Latest runs</h4>
          {RUNS.map(([t, l, s]) => (
            <div key={t} className="flex justify-between py-1 font-mono text-xs">
              <span className="text-muted-foreground"><span className={s === "waiting" ? "text-accent" : "text-teal"}>● </span>{t} · {l}</span>
              <span className={s === "waiting" ? "text-accent" : "text-muted-foreground"}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

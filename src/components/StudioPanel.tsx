import { useEffect, useRef, useState, type PointerEvent } from "react";

type Node = { id: number; title: string; sub: string; tag: string; x: number; y: number };

const INITIAL: Node[] = [
  { id: 1, title: "Customer asks on WhatsApp", sub: "\u201cCan I view the unit on Saturday?\u201d", tag: "TRIGGER", x: 12, y: 14 },
  { id: 2, title: "Checks availability", sub: "agent + landlord calendars", tag: "SI", x: 210, y: 72 },
  { id: 3, title: "Proposes best slots", sub: "3 options sent", tag: "SI", x: 12, y: 132 },
  { id: 4, title: "Staff approves", sub: "one tap", tag: "WAIT", x: 210, y: 192 },
  { id: 5, title: "Confirms & reminds", sub: "all 3 parties", tag: "DONE", x: 12, y: 250 },
];
const EDGES: [number, number][] = [[1, 2], [2, 3], [3, 4], [4, 5]];
const W = 170, H = 58;
const RUNS = [
  ["Facility pass · BBQ pavilion", "45 s"],
  ["Escalator E-04 fault → vendor dispatched", "1 min"],
  ["Viewing confirmed · buyer, agent, landlord", "2 min"],
  ["Stamp duty reminder · day 7 of 14", "sent"],
  ["Co-broke request sent to listing agent", "8 s"],
];

export function StudioPanel() {
  const wrap = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 6, ry: -10, sx: 50, sy: 40 });
  const [nodes, setNodes] = useState(INITIAL);
  const [tick, setTick] = useState(0);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, []);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    setTilt({ ry: (px - 0.5) * 28, rx: -(py - 0.5) * 24, sx: px * 100, sy: py * 100 });
  };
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
      ? { ...n, x: Math.max(0, Math.min(r.width - W, e.clientX - r.left - dx)), y: Math.max(0, Math.min(r.height - H, e.clientY - r.top - dy)) }
      : n));
  };
  const get = (id: number) => nodes.find((n) => n.id === id)!;
  const runs = [0, 1, 2].map((i) => RUNS[(tick + i) % RUNS.length]!);

  return (
    <div ref={wrap} onPointerMove={onMove} onPointerLeave={() => setTilt({ rx: 6, ry: -10, sx: 50, sy: 40 })} style={{ perspective: 1400 }}>
      <div className="glass relative overflow-hidden rounded-[18px] shadow-glow transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}>
        <div className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: `radial-gradient(400px circle at ${tilt.sx}% ${tilt.sy}%, color-mix(in oklab, var(--primary) 35%, transparent), transparent 60%)` }} />
        <div className="relative flex items-center justify-between border-b border-border px-4 py-3 font-mono text-xs">
          <span className="text-foreground">viewing-request.flow</span>
          <span className="text-accent">● live</span>
        </div>
        <div ref={canvasRef} onPointerMove={moveDrag} onPointerUp={() => (drag.current = null)} className="dot-grid relative h-[322px] touch-none">
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="edge" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--teal)" /></linearGradient>
            </defs>
            {EDGES.map(([a, b]) => {
              const A = get(a), B = get(b);
              const x1 = A.x + W / 2, y1 = A.y + H / 2, x2 = B.x + W / 2, y2 = B.y + H / 2, my = (y1 + y2) / 2;
              return <path key={`${a}-${b}`} d={`M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`} fill="none" stroke="url(#edge)" strokeWidth="1.5" strokeDasharray="5 5" />;
            })}
          </svg>
          {nodes.map((n) => (
            <div key={n.id} onPointerDown={(e) => startDrag(e, n)}
              className="glass absolute cursor-grab select-none rounded-xl px-3 py-2 active:cursor-grabbing"
              style={{ left: n.x, top: n.y, width: W }}>
              <div className="font-mono text-[10px] tracking-wider text-primary">{n.tag}</div>
              <div className="text-[13px] font-medium leading-tight text-foreground">{n.title}</div>
              <div className="truncate font-mono text-[10px] text-muted-foreground">{n.sub}</div>
            </div>
          ))}
          <span className="absolute bottom-2 right-3 font-mono text-[10px] text-muted-foreground">drag the steps</span>
        </div>
        <div className="relative border-t border-border px-4 py-3">
          <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Latest runs</h4>
          {runs.map(([l, s], i) => (
            <div key={`${tick}-${i}`} className="flex justify-between gap-3 py-1 font-mono text-xs">
              <span className="truncate text-muted-foreground"><span className="text-teal">● </span>{l}</span>
              <span className="shrink-0 text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

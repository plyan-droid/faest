import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LightStream } from "@/components/LightStream";
import { StudioPanel } from "@/components/StudioPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Morpheus by Faest | Workflow automation studio" },
      { name: "description", content: "Draw the work once. Morpheus connects your tools and runs your workflows on their own, made by Faest in Singapore." },
      { property: "og:title", content: "Morpheus by Faest | Workflow automation studio" },
      { property: "og:description", content: "Sketch the steps on a canvas. Morpheus runs them every time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Em = ({ children }: { children: ReactNode }) => (
  <em className="text-brand pr-1 font-serif font-normal italic">{children}</em>
);

function Logo() {
  return (
    <a href="#top" className="font-display text-xl font-semibold tracking-tight text-foreground">
      F<span className="text-brand">æ</span>ST
    </a>
  );
}

const btnPrimary = "bg-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow transition hover:opacity-90";
const btnGhost = "glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-foreground transition hover:border-primary";

const STEPS = [
  ["Pick a trigger", "Start from something that already happens: a new order, a signed form, an email from a client.", "when shopify.order.created"],
  ["Add the rules", "Write the decisions your team makes by habit. Big orders go to a person. Small ones go straight through.", "if total > 500 → ask ops lead\nelse → send to packing"],
  ["Let it run", "Morpheus runs the flow around the clock and pings the right person only when it needs a yes.", "✓ 1,284 runs today · 3 waiting"],
];
const STATS = [
  ["200+", "apps it connects to, from Shopify to Xero"],
  ["< 1 s", "typical time from trigger to first step"],
  ["Every run", "logged, searchable and easy to replay"],
];

function Index() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden">
      <LightStream />
      <header className="sticky top-0 z-20 border-b border-border backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#studio" className="hover:text-foreground">Morpheus Studio</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#start" className="hover:text-foreground">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <span className="glass hidden rounded-full px-3 py-1 font-mono text-xs text-muted-foreground sm:inline"><span className="text-accent">●</span> 1,284 runs today</span>
            <a href="#start" className={btnPrimary}>Try Morpheus</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="studio" className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-2">
          <div className="reveal">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">Morpheus workflow studio</p>
            <h1 className="text-5xl leading-[1.02] text-foreground md:text-6xl">Draw the work once. Let it <Em>run on its own.</Em></h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Morpheus connects the tools your team already uses. You sketch the steps on a canvas, and it runs them every time, asking a person only when a decision needs one.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#start" className={btnPrimary}>Start building free</a>
              <a href="#how" className={btnGhost}><svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6z" /></svg>See a flow in 90 seconds</a>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">14-day trial · no credit card · set up in an afternoon</p>
          </div>
          <div className="reveal"><StudioPanel /></div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 className="text-4xl text-foreground md:text-5xl">Three steps from <Em>“we always do this”</Em> to done.</h2>
            <p className="mt-5 text-muted-foreground">Most teams start with one task they repeat every week. Morpheus turns it into a flow in minutes, then keeps a record of every run so you can see what happened and why.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map(([t, d, c], i) => (
              <article key={t} className="glass reveal rounded-[18px] p-6" style={{ transitionDelay: `${i * 120}ms` }}>
                <p className="font-mono text-xs text-primary">Step {i + 1}</p>
                <h3 className="mt-3 text-2xl text-foreground">{t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
                <pre className="mt-5 whitespace-pre-wrap rounded-lg border border-border bg-background/60 p-3 font-mono text-xs text-teal">{c}</pre>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="glass reveal grid rounded-[18px] md:grid-cols-3">
            {STATS.map(([n, l]) => (
              <div key={n} className="border-border p-8 md:border-r md:last:border-r-0">
                <div className="text-brand font-display text-4xl font-semibold">{n}</div>
                <p className="mt-2 text-sm text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="start" className="mx-auto max-w-3xl px-6 py-28 text-center">
          <div className="reveal">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">Get started</p>
            <h2 className="text-5xl text-foreground md:text-6xl">Build your first flow <Em>today.</Em></h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#top" className={btnPrimary}>Start building free</a>
              <a href="#top" className={btnGhost}>Talk to the Faest team</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row">
          <span>© 2026 Faest · Singapore · Morpheus workflow studio</span>
          <span>Concept draft. Stats and integrations are placeholders.</span>
        </div>
      </footer>
    </div>
  );
}

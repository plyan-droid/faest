import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LightStream } from "@/components/LightStream";
import { StudioPanel } from "@/components/StudioPanel";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AwardsStrip, PartnerMarquee } from "@/components/TrustStrips";
import yadah from "@/assets/logos/yadah-wang.png.asset.json";
import wordmark from "@/assets/faest-wordmark-t.png.asset.json";
import { SolutionThumbnail } from "@/components/SolutionThumbnail";

const HOW = [
  ["Describe the work", "Explain the outcome, the people involved, and the systems the process needs to connect."],
  ["Review the workflow", "Inspect the generated steps, adjust the logic, and add the right approvals and follow-ups."],
  ["Approve and improve", "Launch with human oversight, monitor how work moves, and refine the process over time."],
];
const PICK = [
  ["Trained on your data", "Upload docs, paste SOPs, connect your tools. Agents learn your business, not generic answers."],
  ["Process-aware", "Map the people, systems, rules, approvals and follow-ups behind the work, not just the prompt."],
  ["Review before launch", "Inspect generated steps, adjust the logic, and approve a workflow before it goes live."],
  ["Built for operations", "Turn repeatable business processes into visible workflows your team can understand and improve."],
  ["Flexible by design", "Start from your business intent and shape each workflow around the tools and decisions involved."],
  ["Human-in-the-loop", "Approval gates, escalation rules, real-time monitoring. AI augments your team, never replaces oversight."],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FæST | AI Agents for Business" },
      { name: "description", content: "AI agents that handle sales, marketing, customer support and property operations on WhatsApp and beyond. Live in days, not months." },
      { property: "og:title", content: "FæST | AI Agents for Business" },
      { property: "og:description", content: "AI agents that handle sales, marketing, customer support and property operations on WhatsApp and beyond." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Em = ({ children }: { children: ReactNode }) => (
  <em className="text-brand pr-1 font-serif font-normal italic">{children}</em>
);
const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">{children}</p>
);

const btnPrimary = "bg-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow transition hover:opacity-90";
const btnGhost = "glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-foreground transition hover:border-primary";

const POINTS = [
  ["Replies instantly", "Answers in seconds and remembers past conversations, even weeks later. Knows when to hand off to a real person instead of guessing."],
  ["Real-time AI business intelligence", "Turns every conversation into clear numbers: meetings booked, deals closed, issues raised. You see what's working, not just how many messages went out."],
  ["Works where your customers already are", "Runs inside WhatsApp, LINE, Kakao, Instagram and Messenger, and gets smarter from every chat."],
];
const SOLUTIONS = [
  ["Content Gen & Marketing AI", "Create images, videos and copy from one prompt, then schedule and measure them in one place.", "E-commerce, agencies, F&B, retail, media"],
  ["AI Creative Studio", "A guided image studio. Set the look, add references, pick from multiple AI models, and generate.", "Marketing teams, creative agencies, product visuals"],
  ["Customer Support AI", "24/7 answers on WhatsApp, with smart handover to your team when a person is needed.", "Enterprise, travel, finance"],
  ["AI Chat for Operations", "Finance and supply chain agents inside chat. Order, reconcile and get answers on WhatsApp, LINE or Kakao without opening another app.", "Distributors, F&B, retail groups"],
  ["Sales AI Suite", "3-way scheduling plus rental and sale deals run end to end on WhatsApp.", "Property, car dealers, recruitment, renovation"],
  ["Property Intelligence", "Search every listing across your agency in chat. Find the unit and the agent who holds it.", "Property agencies"],
  ["Rental Platform", "An Airbnb-style platform for long-term rentals. Tenants find, apply and pay in one place.", "Landlords, property managers"],
  ["Property Management AI", "One branded app for residents, managers, security and technicians, with agents that do the work.", "Condos, estates, managing agents"],
  ["Mall Management AI", "Tenants, shoppers and your ops team on one record. Agents do the chasing.", "Malls, retail centres"],
  ["Training Management AI", "The full training lifecycle, from enquiry to certificate. Singapore-ready.", "Training providers, academies"],
];
const TIMELINE = [
  ["14:15", "It notices", "The escalator reports its own fault.", "Sense"],
  ["14:15", "Case opens", "Priority set. The vendor response clock starts.", "Understand"],
  ["14:16", "You approve", "One-tap approval, recorded in your name.", "Gate"],
  ["14:17", "Everyone told", "Shoppers rerouted. Tenants notified.", "Prepare"],
  ["15:40", "Job closed", "Photos, fault code and safety check logged.", "Record"],
  ["15:41", "Writes itself up", "Day log and vendor scorecard updated.", "Record"],
];
const WHY = [
  ["One case file for everyone.", "Tenants, shoppers and ops share one record. No re-typing."],
  ["Agents that act, not just alert.", "They open the case, assign the vendor and chase the deadline."],
  ["Approval gates built in.", "Money, access, data and safety always wait for a named person."],
  ["Scoped and fully audited.", "Agents only act within their role. Every action is on record."],
];
const CONNECTS = "property management and ERP · building management and IoT · carpark and plate recognition · POS and turnover feeds · messaging and email · maintenance systems · access control · video management · accounting · single sign-on";
const INDUSTRIES = [
  ["Property & Real Estate", "Residential, commercial, property management"],
  ["Education & Training", "Tuition centres, adult training schools, enrichment academies, preschools"],
  ["Financial & Professional Services", "Insurance agencies, mortgage and loan brokers, legal consultancies, business coaching"],
  ["Healthcare & Wellness", "Medical, dental, aesthetics, physiotherapy, TCM clinics"],
  ["Lifestyle & Consumer", "Retail, travel agencies, beauty salons, fitness gyms"],
];
const RESULTS = [
  ["PwC Singapore", "Smart compliance system", "Automated internal declarations of employee share trading."],
  ["NCS", "Micropayments for DBS", "A blockchain-based micropayment solution, built with NCS."],
  ["Ascentis", "AI-driven customer engagement", "Our AI built into Ascentis products, anticipating client needs, personalising interactions and speeding up replies."],
];
const QUOTES = [
  ["The AI-powered Event Scheduler has transformed the way we work by eliminating operational pain points we've struggled with for years. It frees up our time to focus on higher-value tasks, improve efficiency, and ultimately deliver happier customers.", "Charlton Kwan", "Head of Sales, Marine Division, ST Engineering"],
  ["Working with FæST has really helped us modernise our operations. Their WhatsApp and LINE AI Agent makes order tracking and supplier coordination so much easier. Our team spends less time on admin and more time giving customers the best experience possible.", "Yadah Wang", "Head of Commercial at Craveva"],
  ["With FæST, Huawei is well poised to offer a suite of offerings and tools to companies globally who wish to adopt AI technology into their inventory or system.", "Daniel Zhou", "President of Latin America and the Caribbean, Huawei"],
  ["The search for the right partner was paramount to ensure the quality of training received by our attendees are up to date. With FæST, we are able to bridge the gap between tech and non-tech users by using their platform.", "Thomas Yeoh", "Director for Corporate Development, PhillipCapital"],
];
const NAV = [["Solutions", "#solutions"], ["Industries", "#industries"], ["Results", "#results"], ["Contact", "#contact"]];

function Logo() {
  return <a href="#top" className="inline-flex items-center"><img src={wordmark.url} alt="FæST" className="h-8 w-auto" /></a>;
}

function Index() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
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
            {NAV.map(([l, h]) => <a key={l} href={h} className="hover:text-foreground">{l}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <span className="glass hidden rounded-full px-3 py-1 font-mono text-xs text-muted-foreground sm:inline"><span className="text-teal">●</span> agents online</span>
            <a href="#contact" className={btnPrimary}>Book a scoping call</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>AI agents for business</Eyebrow>
            <h1 className="text-5xl leading-[1.02] text-foreground md:text-6xl">AI agents that work <Em>for your business.</Em></h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Sales, marketing, customer support and property operations, automated on WhatsApp, LINE and beyond. Your agents do the chasing. Your people make the decisions.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className={btnPrimary}>Book a free scoping call</a>
              <a href="#story" className={btnGhost}><svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6z" /></svg>Watch a demo</a>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">Not sure which solution fits? We'll scope it with you. No commitment required.</p>
          </div>
          <div className="reveal"><StudioPanel /></div>
        </section>

        <AwardsStrip />
        <PartnerMarquee />

        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">From business intent to a working process <Em>in 3 steps.</Em></h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {HOW.map(([t, d], i) => (
              <article key={t} className="glass reveal rounded-[18px] p-6" style={{ transitionDelay: `${i * 120}ms` }}>
                <p className="font-mono text-xs text-primary">Step 0{i + 1}</p>
                <h3 className="mt-3 text-2xl text-foreground">{t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>Conversations that create opportunities</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">Most AI just answers messages. <Em>Ours learns what actually helps.</Em></h2>
            <p className="mt-5 text-muted-foreground">Our agents get better with every conversation. They remember context, act on it, and show you what's working.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {POINTS.map(([t, d], i) => (
              <article key={t} className="glass reveal rounded-[18px] p-6" style={{ transitionDelay: `${i * 120}ms` }}>
                <p className="font-mono text-xs text-primary">0{i + 1}</p>
                <h3 className="mt-3 text-2xl text-foreground">{t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="solutions" className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>Our solutions</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">10 AI solutions. <Em>One platform.</Em></h2>
            <p className="mt-5 text-muted-foreground">Each one can run on its own or together. Start with the problem that costs you the most time.</p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map(([n, d, b], i) => (
              <article key={n} className="glass reveal group flex flex-col overflow-hidden rounded-[18px]">
                <SolutionThumbnail index={i} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl text-foreground">{n}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{d}</p>
                  <p className="mt-4 font-mono text-[11px] text-teal">Best for: {b}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="reveal mt-10 text-center text-sm text-muted-foreground">Not sure which fits? We'll scope it with you. No commitment required.</p>
        </section>

        <section id="story" className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>One incident, start to finish</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">Saturday, 2:15pm. <Em>An escalator stops.</Em></h2>
            <p className="mt-5 text-muted-foreground">Here's how our Mall Management AI handles it, with only one human decision in the chain.</p>
          </div>
          <ol className="mt-14 space-y-4 border-l border-border pl-6">
            {TIMELINE.map(([t, s, d, st]) => (
              <li key={s} className="glass reveal relative rounded-[18px] p-5">
                <span className="bg-brand absolute -left-[31px] top-7 h-2.5 w-2.5 rounded-full" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-sm text-primary">{t} · <span className="text-foreground">{s}</span></p>
                  <span className={`font-mono text-[11px] uppercase tracking-wider ${st === "Gate" ? "text-accent" : "text-teal"}`}>{st}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {WHY.map(([t, d]) => (
              <div key={t} className="reveal"><h3 className="text-lg text-foreground">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <p className="reveal mt-10 text-sm text-muted-foreground"><span className="text-foreground">Connects to what you already run: </span>{CONNECTS}.</p>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>Why teams pick FæST</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">The infrastructure for <Em>serious AI.</Em></h2>
            <p className="mt-5 text-muted-foreground">Built for teams that need AI to move real work forward with clarity and control.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PICK.map(([t, d]) => (
              <article key={t} className="glass reveal rounded-[18px] p-6">
                <h3 className="text-xl text-foreground">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="industries" className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>Industries we serve</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">Built for businesses that <Em>sell and serve over chat.</Em></h2>
          </div>
          <div className="glass reveal mt-14 divide-y divide-border rounded-[18px]">
            {INDUSTRIES.map(([n, d]) => (
              <div key={n} className="grid gap-1 p-6 md:grid-cols-[320px_1fr]">
                <h3 className="text-lg text-foreground">{n}</h3><p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <p className="reveal mt-8 text-sm text-muted-foreground">Not on the list? Our agents adapt to any business that sells or serves customers over chat.</p>
        </section>

        <section id="results" className="mx-auto max-w-6xl px-6 py-24">
          <div className="reveal max-w-2xl">
            <Eyebrow>Success stories</Eyebrow>
            <h2 className="text-4xl text-foreground md:text-5xl">Projects that <Em>made an impact.</Em></h2>
          </div>
          <article className="glass reveal mt-14 rounded-[18px] p-8 shadow-glow md:p-10">
            <p className="font-mono text-xs text-primary">ST Engineering · Singapore Airshow 2026 (Event AI Agent)</p>
            <p className="mt-4 max-w-3xl text-2xl text-foreground md:text-3xl">They needed it in 4 weeks. We had a fully working AI agent for VIP scheduling and engagement live in <span className="text-brand font-semibold">10 days</span>.</p>
          </article>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {RESULTS.map(([c, t, d]) => (
              <article key={c} className="glass reveal rounded-[18px] p-6">
                <p className="font-mono text-xs text-primary">{c}</p>
                <h3 className="mt-3 text-xl text-foreground">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
          <figure className="glass reveal mt-16 grid items-center gap-8 rounded-[18px] p-8 md:grid-cols-[180px_1fr] md:p-10">
            <div className="from-brand to-teal flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br font-sans text-5xl font-medium text-primary-foreground">AT</div>
            <div>
              <blockquote className="font-sans text-xl font-normal leading-relaxed text-foreground md:text-2xl">“By leveraging FæST's AI suite, we're able to focus more on product innovation while significantly shortening our time to market. At the same time, we've reduced development costs by up to 90%.”</blockquote>
              <figcaption className="mt-4 text-sm"><span className="text-foreground">Anson Tan</span><span className="text-muted-foreground"> · Country Head, Viu International Ltd / PCCW</span></figcaption>
            </div>
          </figure>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {QUOTES.map(([q, n, r]) => (
              <figure key={n} className="glass reveal rounded-[18px] p-6">
                <blockquote className="font-sans text-lg font-normal leading-relaxed text-foreground">“{q}”</blockquote>
                <figcaption className="mt-4 text-sm"><span className="text-foreground">{n}</span><span className="text-muted-foreground"> · {r}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-3xl px-6 py-28 text-center">
          <div className="reveal">
            <Eyebrow>Get started</Eyebrow>
            <h2 className="text-5xl text-foreground md:text-6xl">Let's build your <Em>AI workforce.</Em></h2>
            <p className="mx-auto mt-6 max-w-xl text-muted-foreground">Tell us the task that eats the most of your team's time. We'll show you what an agent can take off their plate. No commitment required.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="mailto:support@faest.si" className={btnPrimary}>Book a free scoping call</a>
              <a href="#contact" className={btnGhost}>Chat with us on WhatsApp</a>
            </div>
            <p className="mt-8 font-mono text-xs text-muted-foreground">support@faest.si · faest.io</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-8 font-mono text-xs text-muted-foreground md:flex-row">
          <span>FæST · © 2026 · Our WhatsApp AI platform: Quicksales.ai</span>
          <span className="flex flex-wrap gap-4">
            {NAV.map(([l, h]) => <a key={l} href={h} className="hover:text-foreground">{l}</a>)}
            <a href="#top" className="hover:text-foreground">Privacy policy</a>
          </span>
        </div>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}

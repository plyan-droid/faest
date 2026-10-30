import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { LightStream } from "@/components/LightStream";
import { StudioPanel } from "@/components/StudioPanel";
import { WhatsAppFloat, WA_URL } from "@/components/WhatsAppFloat";
import { AwardsStrip, PartnerMarquee } from "@/components/TrustStrips";
import charlton from "@/assets/logos/charlton-kwan.png.asset.json";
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
  ["Human-in-the-loop", "Approval gates, escalation rules, real-time monitoring. SI augments your team, never replaces oversight."],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FæST | Superintelligence for Business" },
      { name: "description", content: "Superintelligence that handles sales, marketing, customer support and property operations on WhatsApp and beyond. Live in days, not months." },
      { property: "og:title", content: "FæST | Superintelligence for Business" },
      { property: "og:description", content: "Superintelligence that handles sales, marketing, customer support and property operations on WhatsApp and beyond." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Em = ({ children }: { children: ReactNode }) => (
  <em className="text-brand pr-1 font-serif font-light italic">{children}</em>
);
const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="label-pill mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{children}</p>
);
const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-foreground md:text-[3.4rem]">{children}</h2>
);
const card = "card-premium reveal lift rounded-[20px]";

const btnPrimary = "bg-brand btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90";
const btnGhost = "inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground transition hover:border-primary hover:bg-secondary";

const POINTS = [
  ["Replies instantly", "Answers in seconds and remembers past conversations, even weeks later. Knows when to hand off to a real person instead of guessing."],
  ["Real-time SI business intelligence", "Turns every conversation into clear numbers: meetings booked, deals closed, issues raised. You see what's working, not just how many messages went out."],
  ["Works where your customers already are", "Runs inside WhatsApp, LINE, Kakao, Instagram and Messenger, and gets smarter from every chat."],
];
const SOLUTIONS = [
  ["Content Gen & Marketing SI", "Create images, videos and copy from one prompt, then schedule and measure them in one place.", "E-commerce, agencies, F&B, retail, media"],
  ["SI Creative Studio", "A guided image studio. Set the look, add references, pick from multiple SI models, and generate.", "Marketing teams, creative agencies, product visuals"],
  ["Customer Support SI", "24/7 answers on WhatsApp, with smart handover to your team when a person is needed.", "Enterprise, travel, finance"],
  ["SI Chat for Operations", "Finance and supply chain agents inside chat. Order, reconcile and get answers on WhatsApp, LINE or Kakao without opening another app.", "Distributors, F&B, retail groups"],
  ["Sales SI Suite", "3-way scheduling plus rental and sale deals run end to end on WhatsApp.", "Property, car dealers, recruitment, renovation"],
  ["Property Intelligence", "Search every listing across your agency in chat. Find the unit and the agent who holds it.", "Property agencies"],
  ["Rental Platform", "An Airbnb-style platform for long-term rentals. Tenants find, apply and pay in one place.", "Landlords, property managers"],
  ["Property Management SI", "One branded app for residents, managers, security and technicians, with agents that do the work.", "Condos, estates, managing agents"],
  ["Mall Management SI", "Tenants, shoppers and your ops team on one record. Agents do the chasing.", "Malls, retail centres"],
  ["Training Management SI", "The full training lifecycle, from enquiry to certificate. Singapore-ready.", "Training providers, academies"],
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
  ["Ascentis", "SI-driven customer engagement", "Our SI built into Ascentis products, anticipating client needs, personalising interactions and speeding up replies."],
];
const QUOTES = [
  ["By leveraging FæST's SI suite, we're able to focus more on product innovation while significantly shortening our time to market. At the same time, we've reduced development costs by up to 90%.", "Anson Tan", "Country Head, Viu International Ltd / PCCW"],
  ["With FæST, Huawei is well poised to offer a suite of offerings and tools to companies globally who wish to adopt SI technology into their inventory or system.", "Daniel Zhou", "President of Latin America and the Caribbean, Huawei"],
  ["The search for the right partner was paramount to ensure the quality of training received by our attendees are up to date. With FæST, we are able to bridge the gap between tech and non-tech users by using their platform.", "Thomas Yeoh", "Director for Corporate Development, PhillipCapital"],
];
const NAV = [["Solutions", "#solutions"], ["Industries", "#industries"], ["Results", "#results"], ["Contact", "#contact"]];

function Logo() {
  return <a href="#top" className="inline-flex items-center"><img src={wordmark.url} alt="FæST" className="h-8 w-auto" /></a>;
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  const delay = (i: number) => ({ transitionDelay: `${i * 90}ms` });
  const section = "mx-auto max-w-6xl px-6 py-28 md:py-36";

  return (
    <div id="top" className="relative min-h-screen overflow-x-hidden">
      <LightStream />
      <header className="fixed inset-x-0 top-0 z-20 flex justify-center px-4 pt-4">
        <nav className={`flex w-full items-center justify-between rounded-full border px-5 backdrop-blur-xl transition-all duration-500 ${scrolled ? "max-w-4xl border-border bg-background/70 py-2.5" : "max-w-6xl border-transparent py-4"}`}>
          <Logo />
          <div className="hidden gap-8 text-[13px] text-muted-foreground md:flex">
            {NAV.map(([l, h]) => <a key={l} href={h} className="transition hover:text-foreground">{l}</a>)}
          </div>
          <a href="#contact" className="rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-background transition hover:opacity-90">Book a call</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-44 text-center md:pt-52">
          <div className="reveal flex flex-col items-center">
            <Eyebrow>Superintelligence for business <span className="text-teal">· agents online</span></Eyebrow>
            <h1 className="text-5xl font-medium leading-[0.98] tracking-[-0.05em] text-foreground md:text-[5.5rem]">Superintelligence that works <Em>for your business.</Em></h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">Sales, marketing, customer support and property operations, automated on WhatsApp, LINE and beyond. Your agents do the chasing. Your people make the decisions.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href="#contact" className={btnPrimary}>Book a free scoping call</a>
              <a href="#solutions" className={btnGhost}>Explore solutions</a>
            </div>
            <p className="mt-6 font-mono text-[11px] text-muted-foreground">No commitment required. We'll scope it with you.</p>
          </div>
          <div className="reveal relative mx-auto mt-24 max-w-3xl text-left">
            <div className="bg-brand absolute -inset-x-10 -bottom-10 top-1/2 -z-10 rounded-full opacity-25 blur-3xl" />
            <StudioPanel />
          </div>
        </section>

        <AwardsStrip />
        <PartnerMarquee />

        <section className={section}>
          <div className="reveal max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <H2>From business intent to a working process <Em>in 3 steps.</Em></H2>
          </div>
          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {HOW.map(([t, d], i) => (
              <div key={t} className="reveal border-t border-border pt-8" style={delay(i)}>
                <p className="font-mono text-xs text-primary">0{i + 1}</p>
                <h3 className="mt-5 text-2xl font-medium text-foreground">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={section}>
          <div className="reveal grid gap-8 md:grid-cols-2 md:items-end">
            <div><Eyebrow>Conversations that create opportunities</Eyebrow>
              <H2>Most AI just answers messages. <Em>Ours learns what actually helps.</Em></H2></div>
            <p className="text-muted-foreground md:pb-2">Our agents get better with every conversation. They remember context, act on it, and show you what's working.</p>
          </div>
          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {POINTS.map(([t, d], i) => (
              <div key={t} className="reveal border-t border-border pt-8" style={delay(i)}>
                <p className="font-mono text-xs text-primary">0{i + 1}</p>
                <h3 className="mt-5 text-xl font-medium text-foreground">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="solutions" className={section}>
          <div className="reveal max-w-2xl">
            <Eyebrow>Our solutions</Eyebrow>
            <H2>10 SI solutions. <Em>One platform.</Em></H2>
            <p className="mt-6 text-muted-foreground">Each one can run on its own or together. Start with the problem that costs you the most time.</p>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SOLUTIONS.map(([n, d, b], i) => (
              <article key={n} className={`${card} group flex flex-col overflow-hidden ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`} style={delay(i % 3)}>
                <div className="relative">
                  <SolutionThumbnail index={i} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className={`mt-2 font-medium text-foreground ${i < 2 ? "text-2xl" : "text-lg"}`}>{n}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  <p className="mt-5 font-mono text-[11px] text-teal">Best for: {b}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="reveal mt-12 text-center text-sm text-muted-foreground">Not sure which fits? We'll scope it with you. No commitment required.</p>
        </section>

        <section id="story" className={section}>
          <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
            <div className="reveal lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>One incident, start to finish</Eyebrow>
              <H2>Saturday, 2:15pm. <Em>An escalator stops.</Em></H2>
              <p className="mt-6 text-muted-foreground">Here's how our Mall Management SI handles it, with only one human decision in the chain.</p>
            </div>
            <ol className="relative space-y-3 pl-10">
              <span className="bg-brand absolute bottom-4 left-[11px] top-4 w-px opacity-60" />
              {TIMELINE.map(([t, s, d, st], i) => (
                <li key={s} className={`${card} relative p-5`} style={delay(i)}>
                  <span className={`absolute -left-[34px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-background ${st === "Gate" ? "bg-accent" : "bg-primary"}`} />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm text-foreground"><span className="mr-3 font-mono text-xs text-muted-foreground">{t}</span>{s}</p>
                    <span className={`font-mono text-[10px] uppercase tracking-wider ${st === "Gate" ? "text-accent" : "text-teal"}`}>{st}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-24 grid gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(([t, d], i) => (
              <div key={t} className="reveal" style={delay(i)}><h3 className="text-base font-medium text-foreground">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
            ))}
          </div>
          <p className="reveal mt-12 text-sm leading-relaxed text-muted-foreground"><span className="text-foreground">Connects to what you already run: </span>{CONNECTS}.</p>
        </section>

        <section className={section}>
          <div className="reveal mx-auto max-w-2xl text-center">
            <div className="flex justify-center"><Eyebrow>Why teams pick FæST</Eyebrow></div>
            <H2>The infrastructure for <Em>serious SI.</Em></H2>
            <p className="mt-6 text-muted-foreground">Built for teams that need SI to move real work forward with clarity and control.</p>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PICK.map(([t, d], i) => (
              <article key={t} className={`${card} p-7`} style={delay(i % 3)}>
                <span className="font-mono text-[11px] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-medium text-foreground">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="industries" className={section}>
          <div className="reveal max-w-2xl">
            <Eyebrow>Industries we serve</Eyebrow>
            <H2>Built for businesses that <Em>sell and serve over chat.</Em></H2>
          </div>
          <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map(([n, d], i) => (
              <div key={n} className={`${card} p-6`} style={delay(i)}>
                <h3 className="text-base font-medium text-foreground">{n}</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <p className="reveal mt-8 text-sm text-muted-foreground">Not on the list? Our agents adapt to any business that sells or serves customers over chat.</p>
        </section>

        <section id="results" className={section}>
          <div className="reveal max-w-2xl">
            <Eyebrow>Success stories</Eyebrow>
            <H2>Projects that <Em>made an impact.</Em></H2>
          </div>
          <article className="reveal mt-16 grid gap-8 border-y border-border py-12 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
            <p className="text-brand font-display text-7xl font-medium tracking-[-0.05em] md:text-9xl">10 days</p>
            <div>
              <p className="font-mono text-xs text-primary">ST Engineering · Singapore Airshow 2026 (Event SI Agent)</p>
              <p className="mt-4 text-xl leading-snug text-foreground md:text-2xl">They needed it in 4 weeks. We had a fully working SI agent for VIP scheduling and engagement live in 10 days.</p>
            </div>
          </article>
          <div className="grid divide-border md:grid-cols-3 md:divide-x">
            {RESULTS.map(([c, t, d], i) => (
              <div key={c} className="reveal border-b border-border py-8 md:border-b-0 md:px-8 md:first:pl-0" style={delay(i)}>
                <p className="font-mono text-xs text-primary">{c}</p>
                <h3 className="mt-3 text-lg font-medium text-foreground">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <figure className="card-premium reveal mt-20 grid items-center gap-10 rounded-[24px] p-8 md:grid-cols-[200px_1fr] md:p-12">
            <img src={charlton.url} alt="Charlton Kwan" loading="lazy" className="h-44 w-44 rounded-full object-cover ring-1 ring-border" />
            <div>
              <blockquote className="font-sans text-xl font-light leading-relaxed text-foreground md:text-[1.6rem]">“The SI-powered Event Scheduler has transformed the way we work by eliminating operational pain points we've struggled with for years. It frees up our time to focus on higher-value tasks, improve efficiency, and ultimately deliver happier customers.”</blockquote>
              <figcaption className="mt-6 text-sm"><span className="text-foreground">Charlton Kwan</span><span className="text-muted-foreground"> · Head of Sales, Marine Division, ST Engineering</span></figcaption>
            </div>
          </figure>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {QUOTES.map(([q, n, r], i) => (
              <figure key={n} className={`${card} flex flex-col p-7`} style={delay(i)}>
                <blockquote className="flex-1 font-sans text-[15px] font-normal leading-relaxed text-foreground">“{q}”</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4 text-sm"><span className="block text-foreground">{n}</span><span className="text-xs text-muted-foreground">{r}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-28 md:py-36">
          <div className="card-premium reveal relative overflow-hidden rounded-[28px] px-6 py-20 text-center md:px-16">
            <div className="bg-brand pointer-events-none absolute -top-40 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full opacity-30 blur-3xl" />
            <div className="relative flex flex-col items-center">
              <Eyebrow>Get started</Eyebrow>
              <h2 className="text-5xl font-medium leading-[1] tracking-[-0.05em] text-foreground md:text-7xl">Let's build your <Em>SI workforce.</Em></h2>
              <p className="mx-auto mt-6 max-w-xl text-muted-foreground">Tell us the task that eats the most of your team's time. We'll show you what an agent can take off their plate. No commitment required.</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a href="mailto:support@faest.si" className={btnPrimary}>Book a free scoping call</a>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={btnGhost}>Chat with us on WhatsApp</a>
              </div>
              <p className="mt-8 font-mono text-xs text-muted-foreground">support@faest.si · faest.si</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="hairline mx-auto max-w-6xl" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-xs text-muted-foreground md:flex-row">
          <span className="flex items-center gap-3"><img src={wordmark.url} alt="FæST" className="h-5 w-auto opacity-80" /> © 2026 · Our WhatsApp SI platform: Quicksales.ai</span>
          <span className="flex flex-wrap gap-5">
            {NAV.map(([l, h]) => <a key={l} href={h} className="hover:text-foreground">{l}</a>)}
            <a href="#top" className="hover:text-foreground">Privacy policy</a>
          </span>
        </div>
      </footer>
      <WhatsAppFloat />
    </div>
  );
}

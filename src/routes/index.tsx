import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Himanshu Maurya — Project Manager on the Delivery Line" },
      { name: "description", content: "Project Manager who keeps every release running on time. Ride the Delivery Line through projects, skills and stations." },
    ],
  }),
  component: Index,
});

const STATIONS = [
  { id: "hero", label: "Departure" },
  { id: "about", label: "Conductor" },
  { id: "projects", label: "Cargo" },
  { id: "skills", label: "Toolshed" },
  { id: "journey", label: "The Route" },
  { id: "contact", label: "Terminus" },
];

const PROJECTS = [
  { no: "01", title: "Three trains, one timetable", where: "Zynka Technologies", line: "3 parallel workstreams shipped with 100% on-time delivery and zero budget overruns.", story: "Scope, WBS, milestones and a lot of calendar Tetris. Every Q1 2025 release left the platform on the minute.", color: "var(--signal)" },
  { no: "02", title: "Settlements that add up", where: "Zynka Technologies", line: "Cut settlement discrepancies by 30% with finance and account teams.", story: "Mapped the whole payment lifecycle, from payout to reconciliation, until the numbers stopped arguing with each other.", color: "var(--mustard)" },
  { no: "03", title: "Pan-India EV charging", where: "Oaza Energy", line: "6 frontend modules for a charging management system across 10+ locations.", story: "Live charger status, session monitoring and billing dashboards, with payment and charger APIs wired in and QA-approved.", color: "var(--teal)" },
  { no: "04", title: "The shared parts bin", where: "Oaza Energy", line: "A reusable component library that made new screens much faster to build.", story: "Code splitting, lazy loading and API caching too, because a dashboard nobody waits for is a dashboard people use.", color: "var(--signal)" },
  { no: "05", title: "Eight client launches", where: "Inflection Org", line: "8+ client-facing web projects shipped in Agile sprints.", story: "Where I learned stand-ups, code reviews and why a good change log is a love letter to your future self.", color: "var(--mustard)" },
];

const SKILLS = [
  { crate: "Delivery", items: ["Agile", "Scrum", "Waterfall", "Sprint Planning", "WBS", "Release Mgmt"] },
  { crate: "People", items: ["Stakeholders", "Key Accounts", "Vendors", "Escalations", "Team Lead"] },
  { crate: "Control room", items: ["Risk", "Change Mgmt", "Budget", "KPI Reports", "Capacity"] },
  { crate: "Tools", items: ["Jira", "Confluence", "Notion", "Trello", "MS Project", "Tableau"] },
  { crate: "Engine room", items: ["React", "Next.js", "Node.js", "REST APIs", "PostgreSQL", "MongoDB"] },
];

const JOURNEY = [
  { when: "Oct 2022", title: "Web Developer", org: "Inflection Org", note: "Boarded the train. HTML, CSS, JS and 8+ client projects." },
  { when: "Dec 2022", title: "B.Sc. Mathematics", org: "Rajju Bhaiya University, Prayagraj", note: "Proof that I can balance an equation and a budget." },
  { when: "Feb 2024", title: "Web Developer", org: "Oaza Energy, Pune", note: "Built EV charging dashboards running across India." },
  { when: "Jul 2024", title: "MCA", org: "IGNOU", note: "Master of Computer Applications, earned while shipping." },
  { when: "Apr 2025", title: "Project Manager", org: "Zynka Technologies, Bhopal", note: "Now I run the timetable. Team of 8, sprint velocity up 20%." },
];

const FACTS = [
  "I write code too, so engineers can't hide a blocker from me (lovingly).",
  "My Jira boards are cleaner than my desk. Mostly.",
  "Siemens, Deloitte and BCG job simulations done, for fun.",
];

function useInView() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-observe]");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Mascot({ onPoke, waving }: { onPoke: () => void; waving: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1;
      setEye({ x: (dx / d) * 5, y: (dy / d) * 4 });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <button type="button" onClick={onPoke} aria-label="Himanshu the conductor. Poke him." className="group block rounded-full focus-visible:outline-3 focus-visible:outline-signal">
      <svg ref={ref} viewBox="0 0 220 260" className="w-56 md:w-72 drop-shadow-[8px_8px_0_var(--ink)]" role="img" aria-hidden="true">
        {/* body */}
        <path d="M40 250 Q40 170 110 165 Q180 170 180 250Z" fill="var(--teal)" stroke="var(--ink)" strokeWidth="5" />
        <path d="M110 168 L95 250 M110 168 L125 250" stroke="var(--ink)" strokeWidth="4" />
        <circle cx="110" cy="200" r="5" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="3" />
        <circle cx="110" cy="225" r="5" fill="var(--mustard)" stroke="var(--ink)" strokeWidth="3" />
        {/* waving arm with flag */}
        <g className={waving ? "waving" : "transition-transform duration-300 group-hover:-rotate-12"} style={{ transformOrigin: "172px 190px" }}>
          <path d="M172 190 L196 120" stroke="var(--ink)" strokeWidth="14" strokeLinecap="round" />
          <path d="M172 190 L196 120" stroke="var(--teal)" strokeWidth="8" strokeLinecap="round" />
          <line x1="198" y1="122" x2="206" y2="60" stroke="var(--ink)" strokeWidth="4" />
          <path d="M206 60 L172 70 L204 88Z" fill="var(--signal)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
        </g>
        {/* head */}
        <circle cx="110" cy="110" r="58" fill="oklch(0.78 0.08 60)" stroke="var(--ink)" strokeWidth="5" />
        <path d="M70 138 Q110 175 150 138 Q140 160 110 162 Q80 160 70 138Z" fill="var(--ink)" opacity=".85" />
        {/* eyes */}
        <g className="blink">
          <circle cx="88" cy="108" r="13" fill="white" stroke="var(--ink)" strokeWidth="4" />
          <circle cx="132" cy="108" r="13" fill="white" stroke="var(--ink)" strokeWidth="4" />
          <circle cx={88 + eye.x} cy={108 + eye.y} r="6" fill="var(--ink)" />
          <circle cx={132 + eye.x} cy={108 + eye.y} r="6" fill="var(--ink)" />
        </g>
        <path d="M95 138 Q110 148 125 138" stroke="var(--paper)" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* cap */}
        <path d="M52 82 Q60 30 110 30 Q160 30 168 82Z" fill="var(--ink)" />
        <path d="M44 84 L176 84 L186 96 L40 96Z" fill="var(--ink)" />
        <rect x="96" y="50" width="28" height="18" rx="4" fill="var(--mustard)" stroke="var(--paper)" strokeWidth="2" />
        <text x="110" y="64" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--ink)">PM</text>
      </svg>
    </button>
  );
}

function Train({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 90" className={className} aria-hidden="true">
      <circle className="smoke" cx="40" cy="14" r="10" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="3" />
      <g className="chug">
        <rect x="20" y="20" width="22" height="20" fill="var(--ink)" />
        <path d="M10 40 H110 V72 H10Z M70 18 H110 V40 H70Z" fill="var(--signal)" stroke="var(--ink)" strokeWidth="4" />
        <rect x="80" y="24" width="20" height="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={122 + i * 118} y="30" width="108" height="42" fill={i ? "var(--teal)" : "var(--mustard)"} stroke="var(--ink)" strokeWidth="4" />
            {[0, 1, 2].map((w) => <rect key={w} x={132 + i * 118 + w * 32} y="38" width="22" height="14" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" />)}
          </g>
        ))}
      </g>
      {[30, 90, 150, 200, 270, 320].map((x) => <circle key={x} cx={x} cy="76" r="10" fill="var(--ink)" stroke="var(--paper)" strokeWidth="3" />)}
    </svg>
  );
}

function Index() {
  useInView();
  const [pokes, setPokes] = useState(0);
  const [egg, setEgg] = useState(false);
  const [waving, setWaving] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("hero");
  const [progress, setProgress] = useState(0);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
      for (const s of [...STATIONS].reverse()) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) { setActive(s.id); break; }
      }
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        el.style.transform = `translate3d(0, ${scrollY * Number(el.dataset["parallax"])}px, 0)`;
      });
    };
    const onMove = (e: PointerEvent) => { if (cursor.current) cursor.current.style.transform = `translate(${e.clientX - 14}px, ${e.clientY - 14}px)`; };
    const onKey = (e: KeyboardEvent) => { if (e.key.toLowerCase() === "t" && !(e.target instanceof HTMLInputElement)) fireEgg(); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    addEventListener("keydown", onKey);
    onScroll();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove); removeEventListener("keydown", onKey); };
  }, []);

  function fireEgg() { setEgg(false); requestAnimationFrame(() => setEgg(true)); setTimeout(() => setEgg(false), 3400); }
  function poke() {
    setWaving(true); setTimeout(() => setWaving(false), 1300);
    const n = pokes + 1; setPokes(n);
    if (n >= 5) { setPokes(0); fireEgg(); }
  }

  return (
    <div className="dl-root relative overflow-x-hidden bg-paper text-ink">
      {/* cursor: a signal lamp */}
      <div ref={cursor} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70] hidden size-7 rounded-full border-[3px] border-ink bg-signal mix-blend-normal [@media(pointer:fine)]:block">
        <div className="m-auto mt-[5px] size-2 rounded-full bg-paper" />
      </div>

      {/* easter egg */}
      {egg && (
        <div className="pointer-events-none fixed inset-x-0 bottom-10 z-[65]" role="status">
          <div className="zoom flex items-end gap-4">
            <Train className="w-[420px]" />
            <span className="mb-10 rounded-full border-[3px] border-ink bg-mustard px-4 py-2 font-display text-xl">Chhuk chhuk! All aboard!</span>
          </div>
        </div>
      )}

      {/* navigation: the line map */}
      <nav aria-label="Stations" className="fixed inset-x-0 top-0 z-50 border-b-[3px] border-ink bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <a href="#hero" className="shrink-0 font-display text-xl leading-none">HM<span className="text-signal">.</span></a>
          <div className="relative min-w-0 flex-1">
            <div className="absolute inset-x-2 top-[9px] h-1 rounded bg-ink/20" />
            <div className="absolute left-2 top-[9px] h-1 rounded bg-signal transition-[width]" style={{ width: `calc((100% - 1rem) * ${progress})` }} />
            <ol className="relative flex justify-between">
              {STATIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex flex-col items-center gap-1" aria-current={active === s.id ? "location" : undefined}>
                    <span className={`size-[22px] rounded-full border-[3px] border-ink transition-transform group-hover:scale-125 ${active === s.id ? "bg-signal" : "bg-paper"}`} />
                    <span className="hidden font-mono text-[11px] uppercase tracking-wider md:block">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <button type="button" onClick={() => setDark((d) => !d)} className="btn-pop shrink-0 rounded-full bg-mustard px-3 py-1 font-mono text-xs" aria-pressed={dark}>
            {dark ? "Day run" : "Night run"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header id="hero" data-observe className="relative flex min-h-screen items-center px-4 pt-28 pb-16">
        <div className="halftone absolute -right-20 top-24 size-[480px] rounded-full" data-parallax="0.15" aria-hidden="true" />
        <svg className="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" data-parallax="-0.05">
          <path d="M0 120 L200 60 L330 110 L520 30 L700 100 L880 50 L1060 110 L1240 40 L1440 100 V160 H0Z" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="4" />
        </svg>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="reveal">
            <p className="mb-4 inline-block -rotate-2 border-[3px] border-ink bg-mustard px-3 py-1 font-mono text-xs uppercase tracking-widest">Platform 1 · Project Manager · Bhadohi, UP</p>
            <h1 className="font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[.85]">
              Himanshu<br /><span className="text-signal">Maurya</span>
            </h1>
            <p className="mt-6 max-w-lg text-xl md:text-2xl">I keep messy projects on schedule, the budget intact and the engineers smiling. Mostly in that order.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="btn-pop rounded-full bg-signal px-6 py-3 font-bold text-primary-foreground">See what I've delivered</a>
              <a href="#contact" className="btn-pop rounded-full bg-paper px-6 py-3 font-bold">Book a seat</a>
            </div>
          </div>
          <div className="reveal flex flex-col items-center">
            <Mascot onPoke={poke} waving={waving} />
            <p className="mt-3 font-mono text-xs opacity-70" aria-live="polite">{pokes ? `${5 - pokes} more pokes…` : "psst, poke me"}</p>
          </div>
        </div>
        <Train className="absolute bottom-6 left-4 w-64 md:w-80" />
      </header>

      {/* ticker */}
      <div className="overflow-hidden border-y-[3px] border-ink bg-ink py-3 text-paper" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl">
          {Array.from({ length: 2 }).flatMap((_, k) => ["100% on-time delivery", "★", "+20% sprint velocity", "★", "−30% settlement gaps", "★", "10+ EV charging sites", "★", "3+ years on the line", "★"].map((t, i) => <span key={`${k}-${i}`}>{t}</span>))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" data-observe className="relative px-4 py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div className="reveal">
            <p className="font-mono text-sm uppercase tracking-widest text-signal">Station 2 · Meet the conductor</p>
            <h2 className="mt-2 font-display text-5xl leading-none md:text-7xl">From writing code to running the timetable.</h2>
            <p className="mt-6 text-lg">I started as a web developer, building React dashboards for EV chargers and client sites. Then I noticed I liked the part where everything comes together on time even more than the code itself.</p>
            <p className="mt-4 text-lg">Now I plan sprints, untangle dependencies, talk to clients and finance, and make sure every release pulls out of the station on the minute. I still speak fluent engineer.</p>
          </div>
          <div className="reveal">
            <svg viewBox="0 0 400 220" className="draw mb-6 w-full" aria-label="A ticket booth with a clock showing departure time">
              <path d="M20 200 H380" stroke="var(--ink)" strokeWidth="5" fill="none" />
              <path d="M60 200 V80 L200 30 L340 80 V200" stroke="var(--ink)" strokeWidth="5" fill="none" />
              <path d="M120 200 V120 H280 V200" stroke="var(--signal)" strokeWidth="5" fill="none" />
              <path d="M200 50 m-22 0 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M200 50 V38 M200 50 L210 56" stroke="var(--teal)" strokeWidth="4" fill="none" />
              <path d="M140 150 H260 M140 170 H230" stroke="var(--ink)" strokeWidth="4" fill="none" />
            </svg>
            <ol className="space-y-5">
              {FACTS.map((f, i) => (
                <li key={f} className="ticket flex items-start gap-4 p-4" style={{ rotate: `${[-1.5, 1, -0.5][i]}deg` }}>
                  <span className="shrink-0 font-display text-3xl text-signal">0{i + 1}</span>
                  <span className="min-w-0 text-lg">{f}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" data-observe className="relative border-y-[3px] border-ink bg-paper-2 px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm uppercase tracking-widest text-signal">Station 3 · The cargo</p>
          <h2 className="mt-2 max-w-3xl font-display text-5xl leading-none md:text-7xl">Every car carries a delivery. Open the doors.</h2>
          <div className="mt-14 flex snap-x gap-0 overflow-x-auto pb-6 md:flex-wrap md:gap-y-10 md:overflow-visible">
            {PROJECTS.map((p, i) => (
              <article key={p.no} tabIndex={0} onClick={(e) => e.currentTarget.classList.toggle("open")} className="car reveal relative w-[82vw] shrink-0 snap-center px-2 sm:w-80 md:w-1/3" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="relative h-72 overflow-hidden rounded-t-2xl border-[4px] border-ink bg-paper">
                  <div className="flex h-full flex-col justify-between p-5">
                    <p className="font-mono text-xs uppercase tracking-widest">{p.where}</p>
                    <p className="text-lg">{p.story}</p>
                  </div>
                  <div className="car-door door-l absolute inset-y-0 left-0 w-1/2 border-r-2 border-ink p-4" style={{ background: p.color }}>
                    <span className="font-display text-5xl">{p.no}</span>
                  </div>
                  <div className="car-door door-r absolute inset-y-0 right-0 flex w-1/2 items-end justify-end border-l-2 border-ink p-4" style={{ background: p.color }}>
                    <span className="font-mono text-xs">open ›</span>
                  </div>
                </div>
                <div className="border-x-[4px] border-b-[4px] border-ink bg-ink p-4 text-paper">
                  <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
                  <p className="mt-1 text-sm opacity-90">{p.line}</p>
                </div>
                <div className="flex justify-around" aria-hidden="true"><span className="-mt-3 size-7 rounded-full border-[3px] border-paper bg-ink" /><span className="-mt-3 size-7 rounded-full border-[3px] border-paper bg-ink" /></div>
              </article>
            ))}
          </div>
          <div className="h-2 rounded bg-ink" aria-hidden="true" />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" data-observe className="px-4 py-28">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm uppercase tracking-widest text-signal">Station 4 · The toolshed</p>
          <h2 className="mt-2 font-display text-5xl leading-none md:text-7xl">Crates I carry to every project.</h2>
          <div className="mt-14 space-y-10">
            {SKILLS.map((s, i) => (
              <div key={s.crate} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="flex flex-wrap items-end gap-3">
                  <span className="mr-2 w-36 shrink-0 font-display text-2xl">{s.crate}</span>
                  {s.items.map((it, j) => (
                    <span key={it} className="btn-pop inline-block bg-paper px-3 py-2 font-mono text-sm" style={{ rotate: `${((j * 37) % 7) - 3}deg`, background: j % 3 === 0 ? "var(--mustard)" : j % 3 === 1 ? "var(--paper)" : "var(--teal)" }}>{it}</span>
                  ))}
                </div>
                <div className="mt-2 h-3 border-[3px] border-ink bg-paper-2" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" data-observe className="relative border-y-[3px] border-ink bg-ink px-4 py-28 text-paper">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-sm uppercase tracking-widest text-mustard">Station 5 · The route so far</p>
          <h2 className="mt-2 font-display text-5xl leading-none md:text-7xl">Every stop taught me something.</h2>
          <ol className="relative mt-14 border-l-[6px] border-dashed border-mustard pl-8 md:pl-12">
            {JOURNEY.map((j, i) => (
              <li key={j.when + j.title} className="reveal relative mb-12 last:mb-0" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className={`absolute -left-[49px] top-1 size-8 rounded-full border-4 border-paper md:-left-[65px] ${i === JOURNEY.length - 1 ? "bg-signal" : "bg-teal"}`} aria-hidden="true" />
                <p className="font-mono text-sm text-mustard">{j.when}</p>
                <h3 className="font-display text-3xl">{j.title}</h3>
                <p className="font-bold">{j.org}</p>
                <p className="mt-1 max-w-xl opacity-90">{j.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" data-observe className="px-4 py-28">
        <div className="reveal mx-auto max-w-4xl">
          <div className="ticket relative grid overflow-hidden rounded-2xl md:grid-cols-[1fr_auto]">
            <div className="p-8 md:p-12">
              <p className="font-mono text-sm uppercase tracking-widest text-signal">Terminus · One-way ticket</p>
              <h2 className="mt-2 font-display text-5xl leading-none md:text-6xl">Got a project running late?</h2>
              <p className="mt-4 text-lg">Or one that hasn't left the station yet. Either way, I'd love to hear about it.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="mailto:mauryahimanshu1999@gmail.com" className="btn-pop rounded-full bg-signal px-6 py-3 font-bold text-primary-foreground">mauryahimanshu1999@gmail.com</a>
                <a href="https://linkedin.com/in/himanshuinfra" target="_blank" rel="noreferrer" className="btn-pop rounded-full bg-mustard px-6 py-3 font-bold">LinkedIn</a>
                <a href="tel:+917499986369" className="btn-pop rounded-full bg-paper px-6 py-3 font-bold">+91 74999 86369</a>
              </div>
            </div>
            <div className="flex items-center justify-center border-t-[3px] border-dashed border-ink bg-mustard p-6 md:border-t-0 md:border-l-[3px]">
              <p className="font-mono text-sm md:[writing-mode:vertical-rl]">ADMIT ONE · NO DELAYS</p>
            </div>
          </div>
          <p className="mt-10 text-center font-mono text-xs opacity-70">Built by Himanshu Maurya · Hint: press T</p>
        </div>
      </section>
    </div>
  );
}

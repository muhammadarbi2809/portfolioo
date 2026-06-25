/*
 * OBSIDIAN OBSERVATORY — single continuous cinematic exhibition.
 * Black gallery · Ignition Cyan light · oversized Cormorant serif · mono plaques.
 * Persistent 3D sculpture lives behind content (Scene.tsx). Scroll = camera dolly.
 */
import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone, MapPin } from "lucide-react";
import Scene from "@/three/Scene";
import Intro from "@/components/Intro";
import NavRail from "@/components/NavRail";
import Plaque from "@/components/Plaque";
import Logo from "@/components/Logo";
import { useReveal, gsap, ScrollTrigger } from "@/hooks/useReveal";
import { scrollState } from "@/lib/scroll";
import {
  profile,
  philosophy,
  journey,
  process,
  works,
  skills,
  achievements,
  otherHonors,
  vision,
} from "@/data/content";

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null);
  const [lowPower, setLowPower] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLowPower(isMobile || reduce);

    const lenis = new Lenis({ duration: 1.15, smoothWheel: !reduce });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ scroll, limit, velocity }: any) => {
      const p = limit > 0 ? scroll / limit : 0;
      scrollState.progress = p;
      scrollState.velocity = velocity;
      setProgress(p);
      ScrollTrigger.update();
    });

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    gsap.ticker.lagSmoothing(0);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el && lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0 });
  };

  return (
    <div className="relative bg-black text-foreground grain vignette">
      <Intro />
      <Scene lowPower={lowPower} />

      {/* top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
        <div
          className="h-full bg-[--cyan] shadow-[0_0_12px_var(--cyan)] origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 lg:px-10 py-5 mix-blend-difference">
        <button onClick={() => goTo("hero")} className="flex items-center gap-3">
          <Logo />
          <span className="font-mono-plaque text-[11px] tracking-[0.3em] uppercase">M. Arbi</span>
        </button>
        <button
          onClick={() => goTo("contact")}
          className="font-mono-plaque text-[11px] tracking-[0.3em] uppercase border border-white/30 px-4 py-2 rounded-full hover:border-[--cyan] hover:text-[--cyan] transition-colors duration-300"
        >
          Contact
        </button>
      </header>

      <NavRail lenisTo={goTo} />

      <main className="relative z-10">
        <Hero goTo={goTo} />
        <Philosophy />
        <Journey />
        <Process />
        <Work />
        <Skills />
        <Achievements />
        <Vision />
        <Contact goTo={goTo} />
      </main>
    </div>
  );
}

/* ============================== 01 HERO ============================== */
function Hero({ goTo }: { goTo: (id: string) => void }) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 lg:px-24">
      {/* readability scrim: keeps oversized headline legible over the bright sculpture */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-black via-black/55 to-transparent" />
      <div className="relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono-plaque text-xs tracking-[0.4em] uppercase text-[--cyan] mb-8 glow-soft"
        >
          / 01 — Karachi, Pakistan
        </motion.div>

        <h1 className="font-display font-light leading-[0.85] tracking-tight">
          <Line delay={0.3} className="block text-[18vw] lg:text-[12vw]">Muhammad</Line>
          <Line delay={0.45} className="block text-[18vw] lg:text-[12vw] glow-cyan italic">Arbi</Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 max-w-xl text-lg lg:text-xl text-muted-foreground font-light leading-relaxed"
        >
          {profile.tagline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-4 font-mono-plaque text-[11px] tracking-[0.3em] uppercase text-muted-foreground/70"
        >
          {profile.role}
        </motion.p>
      </div>

      <motion.button
        onClick={() => goTo("philosophy")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-10 left-6 lg:left-24 flex items-center gap-3 font-mono-plaque text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
      >
        <span className="animate-bounce"><ArrowDown size={14} className="text-[--cyan]" /></span>
        Scroll to enter the exhibition
      </motion.button>
    </section>
  );
}

function Line({ children, className, delay }: { children: React.ReactNode; className?: string; delay: number }) {
  return (
    <span className="reveal-mask">
      <motion.span
        className={className}
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: [0.23, 1, 0.32, 1] }}
        style={{ display: "block" }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ============================== 02 PHILOSOPHY ============================== */
function Philosophy() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="philosophy" className="relative min-h-screen flex items-center px-6 lg:px-24 py-32">
      <div className="grid lg:grid-cols-12 gap-12 w-full">
        <div className="lg:col-span-5">
          <Plaque no="02" label={philosophy.eyebrow} />
          <h2 data-reveal className="font-display font-light text-5xl lg:text-7xl mt-8 leading-[0.95] text-balance">
            {philosophy.title}
          </h2>
          <p data-reveal className="mt-8 text-muted-foreground text-lg font-light leading-relaxed max-w-md">
            {philosophy.body}
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center gap-px">
          {philosophy.pillars.map((p) => (
            <div
              key={p.k}
              data-reveal
              className="group flex items-baseline gap-6 border-t border-border py-6 hover:bg-white/[0.02] transition-colors duration-500 px-2"
            >
              <span className="font-display text-3xl lg:text-4xl text-[--cyan] w-44 shrink-0 group-hover:glow-cyan transition-all">{p.k}</span>
              <span className="text-muted-foreground font-light">{p.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== 03 JOURNEY ============================== */
function Journey() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="journey" className="relative px-6 lg:px-24 py-32">
      <Plaque no="03" label="Learning Journey" />
      <h2 data-reveal className="font-display font-light text-5xl lg:text-8xl mt-8 mb-20 leading-none">
        Years emerging<br /><span className="italic glow-cyan">from darkness.</span>
      </h2>
      <div className="relative max-w-5xl ml-auto">
        <div className="absolute left-0 lg:left-32 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[--cyan]/40 to-transparent" />
        <div className="flex flex-col gap-2">
          {journey.map((n, i) => (
            <div
              key={i}
              data-reveal
              className="relative grid lg:grid-cols-[8rem_1fr] gap-4 lg:gap-12 pl-8 lg:pl-0 py-7 group"
            >
              <span
                className="absolute left-[-4px] lg:left-[124px] top-9 w-2.5 h-2.5 rounded-full"
                style={{
                  background: n.highlight ? "var(--cyan)" : "rgba(255,255,255,0.3)",
                  boxShadow: n.highlight ? "0 0 16px var(--cyan)" : "none",
                }}
              />
              <span className="font-mono-plaque text-sm tracking-widest text-[--cyan] lg:text-right pt-1">{n.year}</span>
              <div>
                <h3 className="font-display text-3xl lg:text-4xl font-light group-hover:glow-soft transition-all">
                  {n.title}
                </h3>
                {n.org && <div className="font-mono-plaque text-[11px] tracking-[0.2em] uppercase text-muted-foreground/80 mt-2">{n.org}</div>}
                <p className="text-muted-foreground font-light mt-3 max-w-xl leading-relaxed">{n.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== 04 PROCESS ============================== */
function Process() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="process" className="relative px-6 lg:px-24 py-32">
      <div className="max-w-2xl">
        <Plaque no="04" label="Maker Process" />
        <h2 data-reveal className="font-display font-light text-5xl lg:text-7xl mt-8 leading-[0.95]">
          How a young mind <span className="italic glow-cyan">builds.</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px mt-20 border-t border-l border-border">
        {process.map((p) => (
          <div
            key={p.n}
            data-reveal
            className="border-r border-b border-border p-8 lg:p-10 min-h-[16rem] flex flex-col justify-between hover:bg-[--cyan]/[0.04] transition-colors duration-500 group"
          >
            <span className="font-mono-plaque text-[--cyan] text-sm tracking-widest">{p.n}</span>
            <div>
              <h3 className="font-display text-4xl font-light mb-3 group-hover:glow-soft transition-all">{p.title}</h3>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================== 05 WORK ============================== */
function Work() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="work" className="relative px-6 lg:px-24 py-32">
      <Plaque no="05" label="Featured Creations" />
      <h2 data-reveal className="font-display font-light text-5xl lg:text-8xl mt-8 mb-16 leading-none">
        Things built<br /><span className="italic glow-cyan">before fifteen.</span>
      </h2>
      <div className="flex flex-col">
        {works.map((w) => (
          <article
            key={w.no}
            data-reveal
            className="group grid lg:grid-cols-[5rem_1fr_1fr] gap-6 lg:gap-12 items-start border-t border-border py-12 hover:px-3 transition-all duration-500"
          >
            <span className="font-mono-plaque text-[--cyan] text-sm tracking-widest pt-3">{w.no}</span>
            <div>
              <h3 className="font-display text-4xl lg:text-6xl font-light leading-none group-hover:glow-soft transition-all">{w.title}</h3>
              <div className="font-mono-plaque text-[11px] tracking-[0.25em] uppercase text-[--cyan] mt-4">{w.tool}</div>
            </div>
            <div className="lg:pt-2">
              <p className="text-muted-foreground font-light leading-relaxed">{w.context}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[--cyan] shadow-[0_0_10px_var(--cyan)]" />
                <span className="text-foreground font-medium">{w.outcome}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ============================== 06 SKILLS ============================== */
function Skills() {
  const ref = useReveal<HTMLElement>();
  const groups = Array.from(new Set(skills.map((s) => s.group)));
  return (
    <section ref={ref} id="skills" className="relative px-6 lg:px-24 py-32">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Plaque no="06" label="Skills Ecosystem" />
          <h2 data-reveal className="font-display font-light text-5xl lg:text-7xl mt-8 leading-[0.95]">
            A growing <span className="italic glow-cyan">toolkit.</span>
          </h2>
          <p data-reveal className="text-muted-foreground font-light mt-6 max-w-sm">
            Skills accumulated across robotics labs, app studios, classrooms and competitions.
          </p>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-10">
          {groups.map((g) => (
            <div key={g} data-reveal>
              <div className="font-mono-plaque text-[11px] tracking-[0.3em] uppercase text-muted-foreground/70 mb-4">{g}</div>
              <div className="flex flex-wrap gap-3">
                {skills.filter((s) => s.group === g).map((s) => (
                  <span
                    key={s.label}
                    className="font-display text-2xl lg:text-3xl font-light border border-border rounded-full px-6 py-2 hover:border-[--cyan] hover:text-[--cyan] hover:glow-soft transition-all duration-300"
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== 07 ACHIEVEMENTS ============================== */
function Achievements() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="achievements" className="relative px-6 lg:px-24 py-32">
      <Plaque no="07" label="Achievements & Impact" />
      <h2 data-reveal className="font-display font-light text-5xl lg:text-8xl mt-8 mb-16 leading-none">
        Checkpoints, <span className="italic glow-cyan">not finish lines.</span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px border-t border-l border-border">
        {achievements.map((a) => (
          <div
            key={a.label}
            data-reveal
            className="border-r border-b border-border p-10 hover:bg-[--cyan]/[0.04] transition-colors duration-500 group"
          >
            <div className="font-display text-6xl lg:text-7xl font-light text-[--cyan] group-hover:glow-cyan transition-all leading-none">{a.value}</div>
            <div className="mt-4 text-lg font-medium">{a.label}</div>
            {a.sub && <div className="font-mono-plaque text-[10px] tracking-[0.2em] uppercase text-muted-foreground/70 mt-2">{a.sub}</div>}
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col gap-3 max-w-3xl">
        {otherHonors.map((h) => (
          <div key={h} data-reveal className="flex items-start gap-3 text-muted-foreground font-light">
            <span className="mt-2 w-1 h-1 rounded-full bg-[--cyan] shrink-0" />
            {h}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================== 08 VISION ============================== */
function Vision() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="vision" className="relative min-h-screen flex items-center px-6 lg:px-24 py-32">
      <div className="max-w-4xl">
        <Plaque no="08" label={vision.eyebrow} />
        <h2 data-reveal className="font-display font-light text-6xl lg:text-9xl mt-8 leading-[0.9]">
          {vision.title}
        </h2>
        <p data-reveal className="mt-10 text-xl lg:text-2xl text-muted-foreground font-light leading-relaxed max-w-2xl">
          {vision.body}
        </p>
      </div>
    </section>
  );
}

/* ============================== 09 CONTACT ============================== */
function Contact({ goTo }: { goTo: (id: string) => void }) {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} id="contact" className="relative min-h-screen flex flex-col justify-center px-6 lg:px-24 py-32">
      <Plaque no="09" label="Contact" />
      <h2 data-reveal className="font-display font-light text-6xl lg:text-[10vw] mt-8 leading-[0.85]">
        Let's <span className="italic glow-cyan">build.</span>
      </h2>

      <div data-reveal className="mt-16 grid md:grid-cols-3 gap-px border-t border-l border-border max-w-4xl">
        <a href={`mailto:${profile.email}`} className="border-r border-b border-border p-8 flex flex-col gap-3 hover:bg-[--cyan]/[0.04] transition-colors group">
          <Mail size={18} className="text-[--cyan]" />
          <span className="font-mono-plaque text-[10px] tracking-[0.25em] uppercase text-muted-foreground/70">Email</span>
          <span className="font-light group-hover:text-[--cyan] transition-colors break-all">{profile.email}</span>
        </a>
        <a href={`tel:${profile.phone.replace(/[^0-9+]/g, "")}`} className="border-r border-b border-border p-8 flex flex-col gap-3 hover:bg-[--cyan]/[0.04] transition-colors group">
          <Phone size={18} className="text-[--cyan]" />
          <span className="font-mono-plaque text-[10px] tracking-[0.25em] uppercase text-muted-foreground/70">Phone</span>
          <span className="font-light group-hover:text-[--cyan] transition-colors">{profile.phone}</span>
        </a>
        <div className="border-r border-b border-border p-8 flex flex-col gap-3">
          <MapPin size={18} className="text-[--cyan]" />
          <span className="font-mono-plaque text-[10px] tracking-[0.25em] uppercase text-muted-foreground/70">Location</span>
          <span className="font-light">{profile.location}</span>
        </div>
      </div>

      <footer className="mt-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-t border-border pt-8">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <span className="font-display text-xl">{profile.name}</span>
        </div>
        <button onClick={() => goTo("hero")} className="font-mono-plaque text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-[--cyan] transition-colors">
          Back to top ↑
        </button>
        <span className="font-mono-plaque text-[10px] tracking-[0.2em] uppercase text-muted-foreground/50">
          © {new Date().getFullYear()} — A cinematic exhibition
        </span>
      </footer>
    </section>
  );
}

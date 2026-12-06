"use client";
import { motion, useReducedMotion } from "motion/react";
import { HeroVisual } from "./HeroVisual";

const words1 = ["أفكارك", "تستحق"];
const words2 = ["حضوراً", "استثنائياً."];

function Word({ children, i, accent = false }: { children: string; i: number; accent?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className={`inline-block ${accent ? "relative text-violet-deep" : ""}`}
        initial={reduce ? false : { y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const marqueeItems = [
  ["Websites", "latin"], ["دعوات رقمية", ""], ["Portfolios", "latin"], ["مواقع أعمال", ""],
  ["Digital Invitations", "latin"], ["هوية تشبهك", ""], ["Crafted with care", "latin"], ["تفاصيل مدروسة", ""],
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: d, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="top" className="grain relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* atmospheric backdrop: soft violet glow + fine concentric lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute start-[-12%] top-[10%] h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(closest-side,rgba(107,97,166,0.22),rgba(107,97,166,0)_70%)]" />
        <svg className="absolute start-[-8%] top-[4%] h-[90vmin] w-[90vmin] text-ink/[0.12]" viewBox="0 0 400 400" fill="none">
          {[60, 100, 140, 180, 220].map((r) => <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeWidth="0.6" />)}
        </svg>
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-[1500px] grid-cols-1 items-center gap-0 px-[var(--pad-x)] pb-28 pt-24 lg:grid-cols-[1.02fr_1fr] lg:pt-28">
        {/* Text column (right side in RTL) */}
        <div className="relative z-10 order-2 pt-4 lg:order-1 lg:pt-0">
          <motion.div {...fade(0.1)} className="flex items-center gap-3 text-violet-deep">
            <span className="h-2 w-2 rounded-full bg-violet" aria-hidden />
            <span className="latin-caps text-[0.78rem]">Creative Digital Studio</span>
          </motion.div>

          <h1 id="hero-title" className="mt-7 text-[clamp(2.9rem,6.4vw,6.4rem)] font-bold leading-[1.28] tracking-normal">
            <span className="block">
              {words1.map((w, i) => (<span key={w}><Word i={i}>{w}</Word>{" "}</span>))}
            </span>
            <span className="block">
              <Word i={2}>{words2[0]}</Word>{" "}
              <Word i={3} accent>{words2[1]}</Word>
            </span>
          </h1>

          <motion.p {...fade(0.9)} className="mt-8 max-w-[34rem] text-[1.12rem] leading-[2] text-ink-soft sm:text-[1.2rem]">
            نحوّل أفكارك إلى تجارب رقمية مصممة بعناية، من المواقع الإلكترونية إلى الدعوات الرقمية.
          </motion.p>

          <motion.div {...fade(1.05)} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#services" className="btn btn-solid">
              <span>اكتشف خدماتنا</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="-scale-x-100"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#contact" className="btn btn-ghost"><span>تواصل معنا</span></a>
          </motion.div>
        </div>

        {/* 3D column */}
        <div className="relative order-1 h-[46svh] min-h-[320px] lg:order-2 lg:-me-[var(--pad-x)] lg:h-[72svh]">
          <HeroVisual />
        </div>
      </div>

      {/* bottom ticker + scroll cue */}
      <div className="absolute inset-x-0 bottom-0 border-t border-ink/15 bg-ivory/60 backdrop-blur-[2px]" aria-hidden>
        <div className="overflow-hidden py-4 text-ink/70">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center gap-10 pe-10">
                {marqueeItems.map(([t, cls], i) => (
                  <span key={i} className="flex items-center gap-10">
                    <span className={`${cls} whitespace-nowrap ${cls ? "text-2xl" : "font-display text-xl"}`}>{t}</span>
                    <span className="text-violet">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function Badge() {
  const text = "ELOR  ✦  Creative Studio  ✦  Made with care  ✦  ";
  return (
    <svg viewBox="0 0 200 200" className="spin-slow h-full w-full" aria-hidden>
      <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <text fill="currentColor" style={{ fontFamily: "var(--font-latin)", fontSize: 15.5, letterSpacing: "0.22em", fontStyle: "italic" }}>
        <textPath href="#ring">{text}</textPath>
      </text>
    </svg>
  );
}

function Portrait() {
  const photo = site.owner.photo;
  return (
    <div className="absolute inset-0 overflow-hidden rounded-t-[999px] bg-gradient-to-br from-[#9b92cf] via-violet to-violet-deep">
      {photo ? (
        <Image src={photo} alt={site.owner.name} fill sizes="(min-width:1024px) 35vw, 80vw" className="object-cover" />
      ) : (

        <>
          <div className="absolute left-1/2 top-[34%] h-[28%] aspect-square -translate-x-1/2 rounded-full bg-ivory/90" />
          <span className="latin absolute left-1/2 top-[34%] -translate-x-1/2 text-[clamp(3rem,7vw,5.5rem)] leading-[1.45] text-violet-deep" aria-hidden>E</span>
          <div className="absolute inset-x-[10%] bottom-[8%] flex items-center justify-between text-ivory/90">
            <span className="latin-caps text-[0.7rem]">Your photo</span>
            <span className="text-sm">مكان صورتك</span>
          </div>
          <div className="absolute inset-[6%] rounded-t-[999px] border border-ivory/35" />
        </>
      )}
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yFrame = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const yOutline = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [10, -20]);

  return (
    <section id="about" ref={ref} className="grain relative py-28 lg:py-44" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-[var(--pad-x)] lg:grid-cols-12 lg:gap-8">
        {/* Portrait arch (right in RTL) */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none lg:px-10">
          <motion.div style={{ y: yOutline }} className="absolute inset-0 -translate-x-5 translate-y-5 rounded-t-[999px] border border-ink/35 lg:mx-10" aria-hidden />
          <motion.div style={{ y: yFrame }} className="relative aspect-[4/5] w-full max-w-[28rem] lg:mx-auto">
            <Portrait />
            <div className="absolute -bottom-10 -start-8 h-32 w-32 rounded-full bg-ivory text-ink shadow-[0_0_0_1px_rgba(41,40,32,0.15)] sm:h-36 sm:w-36">
              <Badge />
              <span className="latin absolute inset-0 grid place-items-center text-4xl text-violet-deep" aria-hidden>E</span>
            </div>
          </motion.div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 lg:ps-16">
          <SectionHead no="01" en="About">
            <span id="about-title">مين إحنا ؟ </span>
          </SectionHead>

          <Reveal delay={0.12}>
            <p className="mt-10 flex flex-wrap items-baseline gap-x-4 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.6]">
              <span className="font-normal">إحنا</span>
<span
  className="text-violet-deep"
  style={{
    fontFamily: '"Aref Ruqaa Ink", serif',
    fontWeight: 400,
    fontSize: "1.3em",
  }}
>
  {site.owner.name}
</span>

<span className="latin text-[0.8em] font-normal text-ink-soft">— {site.owner.role}</span>
            </p>
          </Reveal>



      

          <div className="mt-6 max-w-[40rem] space-y-5 text-[1.12rem] leading-[2.05] text-ink-soft">
            {site.owner.intro.map((p, i) => (<Reveal key={i} delay={0.15 + i * 0.08}><p>{p}</p></Reveal>))}
          </div>

          <ul className="mt-14 grid gap-x-12 sm:grid-cols-2">
            {site.owner.pillars.map((p, i) => (
              <Reveal key={p.en} as="li" delay={0.05 * i} className="group border-t border-ink/20 py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[1.3rem]">{p.ar}</h3>
                  <span className="latin text-lg text-violet-deep">{p.en}</span>
                </div>
                <p className="mt-2 text-[0.98rem] leading-[1.95] text-ink-soft/90">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHead } from "./SectionHead";

const values = [
  { en: "Bespoke", title: "تصميم مخصص لكل عميل، وليس قوالب مكررة.", text: "ما في قالب جاهز نحشر فيه فكرتك. نبدأ من صفحة بيضاء، ونرسم التصميم على مقاس شخصيتك وهدفك." },
  { en: "Details", title: "الاهتمام بالتفاصيل الصغيرة.", text: "المسافات، الخطوط، الحركة الخفيفة، لحظة الضغط على الزر. التفاصيل الصغيرة هي اللي تخلّي الشعور كبير." },
  { en: "Simplicity", title: "البساطة والأناقة في التصميم.", text: "نشيل كل شي زايد، ونخلّي المساحة تتنفس. تصميم هادي، واضح، ومريح للعين على كل الشاشات." },
  { en: "Understanding", title: "فهم فكرة العميل واحتياجه قبل البدء.", text: "قبل أي تصميم نسمع منك: شو الفكرة؟ لمين؟ وشو بدك الناس تحس لما تشوفها؟" },
  { en: "Direct", title: "التواصل المباشر خلال مراحل العمل.", text: "محادثة مباشرة معك على إنستغرام في كل مرحلة، تشوف التقدّم وتقول رأيك أول بأول." },
];

function Rings({ active }: { active: number }) {
  const radii = [172, 140, 108, 76, 44];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {radii.map((r, i) => {
        const on = i <= active;
        const isCur = i === active;
        return (
          <g key={r}>
            <circle cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeOpacity={0.16} strokeWidth="1" />
            <circle
              cx="200" cy="200" r={r} fill="none" pathLength={100}
              stroke={isCur ? "var(--color-violet)" : "var(--color-violet-deep)"}
              strokeWidth={isCur ? 3.5 : 1.6}
              strokeLinecap="round"
              strokeDasharray={on ? `${isCur ? 100 : 72} 100` : "0 100"}
              strokeOpacity={on ? 1 : 0}
              style={{ transform: `rotate(${-90 + i * 47}deg)`, transformOrigin: "200px 200px", transition: "stroke-dasharray 1.1s var(--ease-out-expo), stroke-width .6s, stroke-opacity .6s" }}
            />
            {isCur && (
              <circle cx={200 + r * Math.cos(((-90 + i * 47) * Math.PI) / 180)} cy={200 + r * Math.sin(((-90 + i * 47) * Math.PI) / 180)} r="6" fill="var(--color-violet)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function WhyElor() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="why" className="grain relative bg-ivory-deep py-28 lg:py-44" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1500px] px-[var(--pad-x)]">
        <SectionHead no="04" en="Why ELOR">
          <span id="why-title">لماذا <span className="latin text-[1.08em] font-medium">ELOR</span>؟</span>
        </SectionHead>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* sticky visual */}
          <div className="lg:col-span-5">
            <div className="sticky top-[5.2rem] z-10 -mx-[var(--pad-x)] bg-ivory-deep/90 px-[var(--pad-x)] py-3 backdrop-blur-sm lg:top-28 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
              <div className="relative mx-auto aspect-square w-[9.5rem] text-ink sm:w-[12rem] lg:w-full lg:max-w-[30rem]">
                <Rings active={active} />
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div className="px-6">
                    <span className="num block text-[0.8rem] tracking-[0.3em] text-violet-deep lg:text-sm">0{active + 1} / 05</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={active}
                        className="latin block text-[1.15rem] leading-tight text-ink sm:text-2xl lg:text-[2.6rem]"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" }}
                        transition={{ duration: 0.45 }}
                      >
                        {values[active].en}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* statements */}
          <ol className="lg:col-span-7">
            {values.map((v, i) => (
              <li
                key={v.en}
                data-i={i}
                ref={(el) => { refs.current[i] = el; }}
                className={`border-t border-ink/20 py-10 transition-opacity duration-700 lg:flex lg:min-h-[44vh] lg:flex-col lg:justify-center ${active === i ? "opacity-100" : "opacity-35"}`}
              >
                <div className="flex items-baseline gap-5">
                  <span className="num text-xl text-violet-deep">0{i + 1}</span>
                  <span className="latin text-xl text-violet-deep">{v.en}</span>
                </div>
                <h3 className="mt-4 text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.6]">{v.title}</h3>
                <p className="mt-4 max-w-xl text-[1.05rem] leading-[2] text-ink-soft">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

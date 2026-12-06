import Image from "next/image";
import { projects, upcomingSlot, type Project } from "@/content/projects";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function host(url: string) {
  try { return new URL(url).host; } catch { return url; }
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function Preview({ p }: { p: Project }) {
  return (
    <div className="relative overflow-hidden rounded-md border border-ink/20 bg-ivory-deep shadow-[0_40px_70px_-45px_rgba(41,40,32,0.6)] transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-2" style={{ containerType: "inline-size" }}>
      <div className="flex items-center gap-[1.2cqw] border-b border-ink/10 px-[2.5cqw] py-[1.8cqw]">
        <i className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink/25" /><i className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink/25" /><i className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink/25" />
        <span className="mx-auto rounded-full bg-ivory px-[4cqw] py-[0.6cqw] text-[2.4cqw] text-ink-soft" dir="ltr">{host(p.url)}</span>
      </div>
      <div className="relative aspect-[16/10]">
        {p.image ? (
          <Image src={p.image} alt={`لقطة من موقع ${p.title}`} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover object-top" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink-soft to-violet-deep text-ivory">
            <div className="absolute -end-[8%] -top-[18%] h-[70%] aspect-square rounded-full bg-violet/40 blur-3xl" aria-hidden />
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <span className="latin block text-[clamp(2.4rem,7cqw,4.6rem)] leading-none">{p.title}</span>
                <span className="latin-caps mt-[3cqw] block text-[2.6cqw] text-violet-soft">{p.category}</span>
              </div>
            </div>
            <span className="absolute bottom-[3cqw] start-[3.4cqw] text-[2.6cqw] text-ivory/60">معاينة الموقع</span>
          </div>
        )}
        <span className="absolute inset-0 grid place-items-center bg-ink/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden>
          <span className="flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-[0.95rem] text-ink">افتح الموقع <Arrow /></span>
        </span>
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="grain relative py-28 lg:py-44" aria-labelledby="portfolio-title">
      <div className="mx-auto max-w-[1500px] px-[var(--pad-x)]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead no="03" en="Selected Work">
            <span id="portfolio-title">نماذج من أعمالنا</span>
          </SectionHead>
          <Reveal delay={0.1}>
            <p className="num text-[clamp(3rem,8vw,6.5rem)] leading-none text-ink/15" aria-hidden>
              {String(projects.length).padStart(2, "0")}<span className="text-[0.3em] align-top"> projects</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-32">
          {projects.map((p, i) => (
            <article key={p.id} className={`group grid items-center gap-10 lg:grid-cols-12 lg:gap-14`}>
              <Reveal className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`} y={44}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="block">
                  <Preview p={p} />
                </a>
              </Reveal>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <Reveal>
                  <div className="flex items-center gap-4 text-violet-deep">
                    <span className="num text-lg tracking-widest">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-10 bg-current opacity-60" aria-hidden />
                    <span className="latin-caps text-[0.75rem]">{p.category}</span>
                  </div>
                </Reveal>
                <Reveal delay={0.06}><h3 className="latin mt-5 text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-[1.1] not-italic">{p.title}</h3></Reveal>
                <Reveal delay={0.12}><p className="mt-5 text-[1.1rem] leading-[2] text-ink-soft">{p.description}</p></Reveal>
                <Reveal delay={0.16}>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="الوسوم">
                    {p.tags.map((t) => (<li key={t} className="latin rounded-full border border-ink/25 px-3.5 py-1 text-[1rem] not-italic">{t}</li>))}
                  </ul>
                </Reveal>
                <Reveal delay={0.2}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-9">
                    <span>زيارة الموقع التجريبي</span><Arrow />
                    <span className="sr-only"> (يفتح في تبويب جديد)</span>
                  </a>
                </Reveal>
              </div>
            </article>
          ))}

          {/* ✎ مساحة قابلة للتعديل لمشروع قادم — see src/content/projects.ts */}
          <Reveal>
            <div className="grid items-center gap-6 rounded-md border border-dashed border-ink/35 p-8 text-center sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:text-start" data-editable="upcoming-slot">
              <span className="latin mx-auto grid h-20 w-20 place-items-center rounded-full border border-dashed border-violet text-3xl text-violet-deep lg:mx-0">+</span>
              <div>
                <p className="latin-caps text-[0.75rem] text-violet-deep">{upcomingSlot.label}</p>
                <h3 className="mt-2 text-[1.6rem]">{upcomingSlot.title}</h3>
                <p className="mt-1 text-ink-soft">{upcomingSlot.text}</p>
              </div>
              <a href="#contact" className="btn btn-ghost mx-auto lg:mx-0"><span>ابدأ مشروعك</span></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import { Reveal } from "./Reveal";

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.2" /><circle cx="12" cy="12" r="4.1" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const steps = [
  { en: "Say hi", t: "ابعتلي رسالة", d: "رسالة مباشرة (DM) على إنستغرام." },
  { en: "Share", t: "احكيلي فكرتك", d: "شو الفكرة؟ لمين؟ وشو بدك تحس لما تشوفها؟" },
  { en: "Agree", t: "نتفق على التفاصيل", d: "التصميم، المحتوى، والسعر — كله بالرسائل." },
  { en: "Build", t: "نبدأ التنفيذ", d: "وأنت معنا خطوة بخطوة لحد ما تطلع الفكرة." },
];

export function Contact() {
  return (
    <section id="contact" className="on-dark grain-dark relative overflow-hidden bg-ink pt-28 text-ivory lg:pt-44" aria-labelledby="contact-title">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[18%] h-[90vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(107,97,166,0.34),rgba(107,97,166,0)_70%)]" />
      <div className="relative mx-auto max-w-[1500px] px-[var(--pad-x)]">
        <Reveal>
          <div className="flex items-center gap-4 text-violet-soft">
            <span className="num text-lg tracking-[0.2em]">05</span>
            <span className="h-px w-12 bg-current opacity-60" aria-hidden />
            <span className="latin-caps text-[0.8rem]">Contact</span>
            <span className="text-[1.05rem]">— لنبدأ فكرتك!</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 id="contact-title" className="mt-8 max-w-[18ch] text-[clamp(2.6rem,7.2vw,6.6rem)] font-bold leading-[1.35]">
            عندك فكرة؟ خلّينا نبدأ نحولها <span className="text-violet-soft">لشيء حقيقي.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid items-end gap-12 lg:grid-cols-12">
          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="max-w-lg text-[1.2rem] leading-[2.05] text-ivory/80">
              احكيلي عن فكرتك، وخلّينا نناقش التفاصيل ونلاقي الطريقة الأنسب لتنفيذها.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="lg:col-span-6 lg:justify-self-end">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light group !max-w-full !gap-3 !px-6 !py-4 !text-[1.05rem] sm:!gap-4 sm:!px-8 sm:!py-5 sm:!text-[1.15rem]"
            >
              <InstagramIcon size={26} />
              <span>راسلنا على Instagram</span>
              <span className="latin hidden !not-italic text-[1.15rem] opacity-70 sm:inline" dir="ltr">{site.instagram.handle}</span>
              <span className="sr-only"> (يفتح في تبويب جديد)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl border-s border-violet-soft/60 ps-5 text-[1.05rem] leading-[2] text-ivory/85">
            كل النقاشات والاستفسارات وتفاصيل المشاريع والأسعار تتم عن طريق الرسائل المباشرة (DM) على هذا الحساب على إنستغرام:{" "}
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="u-link latin !not-italic text-violet-soft" dir="ltr">{site.instagram.handle}</a>
          </p>
        </Reveal>

        {/* how we start */}
        <ol className="mt-24 grid border-t border-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.07} className="border-b border-ivory/15 py-8 sm:pe-8 lg:border-b-0 lg:border-e lg:last:border-e-0 lg:pe-8 lg:ps-8 first:lg:ps-0">
              <span className="num text-sm tracking-[0.25em] text-violet-soft">0{i + 1} · <span className="latin !tracking-normal">{s.en}</span></span>
              <h3 className="mt-3 text-[1.4rem]">{s.t}</h3>
              <p className="mt-1 text-[0.98rem] leading-[1.95] text-ivory/70">{s.d}</p>
            </Reveal>
          ))}
        </ol>

        {/* payment */}
        <Reveal>
          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-sm border border-ivory/15 px-6 py-5">
            <span className="latin-caps text-[0.75rem] text-violet-soft">Payment</span>
            <span className="latin rounded-full border border-violet-soft/60 px-3 py-0.5 text-lg not-italic text-violet-soft">{site.payment.method}</span>
            <p className="flex-1 basis-72 text-[0.98rem] leading-[1.95] text-ivory/80">{site.payment.note}</p>
          </div>
        </Reveal>
      </div>

      {/* footer */}
      <footer className="relative mt-24 border-t border-ivory/10">
        <div aria-hidden className="latin-caps pointer-events-none select-none overflow-hidden whitespace-nowrap pt-8 text-center text-[clamp(5rem,26vw,24rem)] font-semibold leading-[0.9] !tracking-[0.12em] text-transparent [-webkit-text-stroke:1px_rgba(243,239,231,0.14)]">
          ELOR
        </div>
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-[var(--pad-x)] pb-24 pt-6 text-[0.92rem] text-ivory/65 sm:pb-20">
          <p><span className="latin-caps !tracking-[0.25em]">ELOR</span> © {new Date().getFullYear()} — صُنع بعناية.</p>
          <div className="flex items-center gap-6">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="u-link inline-flex items-center gap-2"><InstagramIcon size={16} /> Instagram<span className="sr-only"> (يفتح في تبويب جديد)</span></a>
            <a href="#top" className="u-link">العودة للأعلى ↑</a>
          </div>
        </div>
      </footer>
    </section>
  );
}

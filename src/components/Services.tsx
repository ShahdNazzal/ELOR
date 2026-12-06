import type { ReactNode } from "react";
import { BrowserPreview, IdeaReveal, InviteStack } from "./ServiceMockups";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

type Service = {
  no: string; en: string; title: string; quote: string; lead: string; items: string[]; visual: ReactNode; flip?: boolean;
};

const services: Service[] = [
  {
    no: "01", en: "Digital Invitations", title: "الدعوات الإلكترونية",
    quote: "لأن مناسباتك لحظات لا تتكرر، تستحق دعوة تشبهها.",
    lead: "كل مناسبة تستحق دعوة خاصة: تصميم يحمل ذوقك وأجواء حفلتك، ويوصل لضيوفك برابط واحد أنيق.",
    items: ["حفلات الزفاف", "الخطوبة", "التخرج", "أعياد الميلاد", "مناسبات وفعاليات خاصة"],
    visual: <InviteStack />,
  },
  {
    no: "02", en: "Personal Websites & Portfolio", title: "المواقع الشخصية والبورتفوليو",
    quote: "خلّي أعمالك تحكي عنك، واجمع إنجازاتك في موقع يعكس هويتك.",
    lead: "موقع شخصي يعرض مشاريعك ومهاراتك وإنجازاتك بشكل مرتب وجميل، كأنه معرضك الخاص على الإنترنت.",
    items: ["أعمالك ومشاريعك", "مهاراتك وإنجازاتك", "بورتفوليو احترافي", "هويتك الشخصية"],
    visual: <BrowserPreview />, flip: true,
  },
  {
    no: "03", en: "Business & Idea Websites", title: "مواقع الأعمال والأفكار الخاصة",
    quote: "عندك فكرة أو مشروع؟ خلّينا نحوله إلى حضور رقمي يليق فيه.",
    lead: "مواقع بسيطة وعصرية للمشاريع التجارية والمبادرات المستقلة والأفكار الإبداعية. أساعدك تحوّل الفكرة إلى موقع حقيقي بتصميم يناسب هدفها.",
    items: ["مواقع للمشاريع التجارية", "مشاريع مستقلة", "أفكار إبداعية", "تصميم يناسب الهدف"],
    visual: <IdeaReveal />,
  },
];

export function Services() {
  return (
    <section id="services" className="on-dark grain-dark relative overflow-hidden bg-ink py-28 text-ivory lg:py-44" aria-labelledby="services-title">
      <div aria-hidden className="pointer-events-none absolute -end-[20vmin] top-[8%] h-[80vmin] w-[80vmin] rounded-full bg-[radial-gradient(closest-side,rgba(107,97,166,0.28),rgba(107,97,166,0)_70%)]" />
      <div className="relative mx-auto max-w-[1500px] px-[var(--pad-x)]">
        <SectionHead no="02" en="Services" dark>
          <span id="services-title">ماذا أقدم؟</span>
        </SectionHead>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-[1.1rem] leading-[2] text-ivory/75">
            ثلاث خدمات، وكل واحدة تُصمَّم من الصفر على مقاس صاحبها.
          </p>
        </Reveal>

        <div className="mt-20 space-y-28 lg:mt-28 lg:space-y-44">
          {services.map((s) => (
            <article key={s.no} className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10" aria-labelledby={`svc-${s.no}`}>
              <div className={`lg:col-span-5 ${s.flip ? "lg:order-2" : ""}`}>
                <Reveal>
                  <div className="flex items-baseline gap-5 text-violet-soft">
                    <span className="num text-[4.5rem] leading-none opacity-90">{s.no}</span>
                    <span className="latin text-xl">{s.en}</span>
                  </div>
                </Reveal>
                <Reveal delay={0.06}>
                  <h3 id={`svc-${s.no}`} className="mt-5 text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.45]">{s.title}</h3>
                </Reveal>
                <Reveal delay={0.12}>
                  <blockquote className="mt-6 border-s border-violet-soft/60 ps-5 font-display text-[1.3rem] leading-[1.9] text-violet-soft">
                    {s.quote}
                  </blockquote>
                </Reveal>
                <Reveal delay={0.16}><p className="mt-6 text-[1.05rem] leading-[2] text-ivory/75">{s.lead}</p></Reveal>
                <ul className="mt-8 divide-y divide-ivory/10 border-y border-ivory/10">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 py-3 text-[1rem] text-ivory/90">
                      <span className="h-1.5 w-1.5 rotate-45 bg-violet-soft" aria-hidden />{it}
                    </li>
                  ))}
                </ul>
                <Reveal delay={0.2}>
                  <a href="#contact" className="btn btn-light mt-9 !py-3 !px-6 !text-[0.95rem]"><span>اطلب هذه الخدمة</span></a>
                </Reveal>
              </div>
              <Reveal className={`lg:col-span-7 ${s.flip ? "lg:order-1" : ""}`} y={50}>
                {s.visual}
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

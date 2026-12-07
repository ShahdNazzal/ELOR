"use client";
/**
 * Three interactive previews, one per service.
 * Everything is pure HTML/CSS (container-query units) so it stays crisp and scales with its box.
 */
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";

/* ═════════════════════════ 1 · Invitations ═════════════════════════ */

const occasions = [
  { key: "wedding", ar: "زفاف", title: "حفل زفاف", en: "Wedding", from: "#9b92cf", to: "#51488a" },
  { key: "engagement", ar: "خطوبة", title: "حفل خطوبة", en: "Engagement", from: "#b7afdc", to: "#6b61a6" },
  { key: "graduation", ar: "تخرج", title: "حفل تخرج", en: "Graduation", from: "#6b61a6", to: "#3a3560" },
  { key: "birthday", ar: "عيد ميلاد", title: "عيد ميلاد", en: "Birthday", from: "#c6c0e4", to: "#7a70b3" },
  { key: "special", ar: "مناسبات خاصة", title: "مناسبة خاصة", en: "Celebration", from: "#8a80c4", to: "#443d73" },
] as const;

function Glyph({ k }: { k: (typeof occasions)[number]["key"] }) {
  const p = { fill: "none", stroke: "#F3EFE7", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" className="w-[26%]" aria-hidden>
      {k === "wedding" && <><circle cx="26" cy="34" r="13" {...p} /><circle cx="40" cy="34" r="13" {...p} /><path d="M32 12l3 4-3 4-3-4z" {...p} /></>}
      {k === "engagement" && <><circle cx="32" cy="40" r="15" {...p} /><path d="M24 20l4-6h8l4 6-8 9z" {...p} /></>}
      {k === "graduation" && <><path d="M6 26 32 14l26 12-26 12z" {...p} /><path d="M18 32v12c0 4 28 4 28 0V32" {...p} /><path d="M58 26v16" {...p} /></>}
      {k === "birthday" && <><path d="M14 56V38h36v18M14 46c6 5 10-5 18 0s12-5 18 0M32 38V24" {...p} /><path d="M32 8c-4 5-4 8 0 11 4-3 4-6 0-11z" {...p} /></>}
      {k === "special" && <path d="M32 6l5.5 17.5L55 29l-17.5 5.5L32 52l-5.5-17.5L9 29l17.5-5.5z" {...p} />}
    </svg>
  );
}

function InviteFace({ o, small = false }: { o: (typeof occasions)[number]; small?: boolean }) {
  return (
    <div className="absolute inset-0 bg-ivory text-ink">
      <div className="absolute inset-[4%] border border-ink/70" />
      <div className="absolute inset-[6.5%] border border-violet/60" />
      <div
        className="absolute left-1/2 top-[11%] grid h-[40%] w-[52%] -translate-x-1/2 place-items-center rounded-t-[999px]"
        style={{ background: `linear-gradient(155deg, ${o.from}, ${o.to})` }}
      >
        <Glyph k={o.key} />
      </div>
      <div className="absolute inset-x-0 top-[55%] text-center">
        <p className="latin leading-none text-ink" style={{ fontSize: small ? "9cqw" : "10.5cqw" }}>{o.en}</p>
        <p className="mt-[3.5cqw] font-display font-semibold leading-none" style={{ fontSize: small ? "9.5cqw" : "11cqw" }}>{o.title}</p>
        <div className="mx-auto mt-[5cqw] flex items-center justify-center gap-[2cqw]" aria-hidden>
          <span className="h-px w-[14cqw] bg-ink/40" /><span className="h-[1.6cqw] w-[1.6cqw] rotate-45 bg-violet" /><span className="h-px w-[14cqw] bg-ink/40" />
        </div>
        <p className="mt-[5cqw] text-ink-soft" style={{ fontSize: "4.6cqw" }}>اسم صاحب الدعوة</p>
        <p className="latin-caps mt-[3cqw] text-violet-deep" style={{ fontSize: "3.2cqw" }}>ELOR</p>
      </div>
    </div>
  );
}

export function InviteStack() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const o = occasions[i];
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 }), sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotX = useTransform(sy, [-1, 1], [10, -10]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div>
      <div
        className="relative mx-auto aspect-[5/4] w-full max-w-[34rem] [perspective:1400px]"
        onPointerMove={onMove}
        onPointerLeave={reset}
      >
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: reduce ? 0 : rotX, rotateY: reduce ? 0 : rotY }}>
          {/* back cards */}
          <div className="absolute start-[6%] top-[10%] h-[78%] w-[36%] rounded-sm bg-violet-deep shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] [transform:translateZ(-60px)_rotate(-9deg)]">
            <span className="latin absolute inset-0 grid place-items-center text-[6cqw] text-violet-soft/80">ELOR</span>
          </div>
          <div className="absolute end-[4%] top-[6%] h-[78%] w-[36%] rounded-sm border border-ivory/25 bg-ink-soft shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] [transform:translateZ(-30px)_rotate(8deg)]">
            <div className="absolute inset-[5%] border border-ivory/20" />
          </div>
          {/* front card */}
          <div className="absolute left-1/2 top-[2%] h-[94%] w-[46%] -translate-x-1/2 [transform:translateZ(40px)]" style={{ containerType: "inline-size" }}>
            <div className="relative h-full w-full overflow-hidden rounded-sm shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={o.key}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -55, x: 30 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 55, x: -30 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <InviteFace o={o} />
                </motion.div>
              </AnimatePresence>
              <i aria-hidden className="pointer-events-none absolute inset-y-0 start-0 w-1/3 bg-gradient-to-r from-white/30 to-transparent opacity-0 [animation:sheen_4.5s_ease-in-out_infinite] motion-reduce:hidden" />
            </div>
          </div>
        </motion.div>
      </div>

      <div role="radiogroup" aria-label="اختر نوع المناسبة" className="mt-10 flex flex-wrap justify-center gap-2.5">
        {occasions.map((x, idx) => (
          <button
            key={x.key}
            type="button"
            role="radio"
            aria-checked={idx === i}
            onClick={() => setI(idx)}
            className={`rounded-full border px-4 py-2 text-[0.95rem] transition-colors duration-500 ${
              idx === i ? "border-ivory bg-ivory text-ink" : "border-ivory/30 text-ivory/85 hover:border-violet-soft hover:text-violet-soft"
            }`}
          >
            {x.ar}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═════════════════════════ 2 · Portfolio websites ═════════════════════════ */

const tabs = ["الرئيسية", "أعمالي", "مهاراتي"] as const;

export function BrowserPreview() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);
  const visible = useRef(true);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || reduce) return;
    const id = setInterval(() => { if (visible.current) setTab((t) => (t + 1) % 3); }, 3800);
    return () => clearInterval(id);
  }, [auto, reduce]);

  const pick = (n: number) => { setAuto(false); setTab(n); };

  return (
    <div ref={boxRef} className="relative mx-auto w-full max-w-[38rem]">
      <div className="relative overflow-hidden rounded-md border border-ivory/20 bg-ivory text-ink shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)]" style={{ containerType: "inline-size" }}>
        {/* chrome */}
        <div className="flex items-center gap-[1.2cqw] border-b border-ink/10 bg-ivory-deep px-[2.5cqw] py-[1.8cqw]">
          <i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-ink/25" /><i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-ink/25" /><i className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-ink/25" />
          <span className="latin mx-auto rounded-full bg-ivory px-[4cqw] py-[0.6cqw] text-[2.6cqw] text-ink-soft not-italic" dir="ltr">yourname.com</span>
        </div>
        {/* mini nav */}
        <div className="flex items-center justify-between px-[4cqw] py-[2.2cqw]">
          <span className="latin text-[3.6cqw] leading-none">Portfolio</span>
          <div role="tablist" aria-label="معاينة الموقع" className="flex gap-[3.2cqw]">
            {tabs.map((t, n) => (
              <button
                key={t} type="button" role="tab" aria-selected={tab === n} onClick={() => pick(n)}
                className={`relative text-[2.7cqw] leading-none transition-colors ${tab === n ? "text-violet-deep" : "text-ink-soft hover:text-ink"}`}
              >
                {t}
                <span className={`absolute -bottom-[1cqw] inset-x-0 h-px bg-violet-deep transition-transform duration-500 ${tab === n ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            ))}
          </div>
        </div>
        {/* panels */}
        <div className="relative aspect-[16/9.2] overflow-hidden">
          <motion.div
            className="absolute inset-x-0 top-0 h-[300%]"
            animate={{ y: `${-tab * (100 / 3)}%` }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* hero */}
            <div className="relative flex h-1/3 items-center justify-between px-[5cqw]">
              <div>
                <p className="latin text-[2.8cqw] text-violet-deep">Hello, I’m</p>
                <p className="font-display text-[8.6cqw] font-bold leading-[1.35]"> Your Name </p>
                <p className="text-[3cqw] text-ink-soft">أعمال تحكي عنك.</p>
                <span className="mt-[2.4cqw] inline-block rounded-full bg-ink px-[3.4cqw] py-[1.2cqw] text-[2.5cqw] text-ivory">شاهد الأعمال</span>
              </div>
              <div className="relative h-[34cqw] w-[24cqw] rounded-t-[999px] bg-gradient-to-br from-[#a59cd3] to-violet-deep">
                <div className="absolute left-1/2 top-[45%] h-[10cqw] w-[10cqw] -translate-x-1/2 rounded-full bg-ivory/90" />
              </div>
            </div>
            {/* work */}
            <div className="h-1/3 px-[5cqw] pt-[1cqw]">
              <p className="latin text-[3.2cqw] text-violet-deep">Selected work</p>
              <div className="mt-[2cqw] grid grid-cols-3 gap-[2.4cqw]">
                {["#292820", "#b7afdc", "#6b61a6", "#e9e2d3", "#51488a", "#3a392e"].map((c, n) => (
                  <div key={n} className="aspect-[4/3] rounded-[0.6cqw]" style={{ background: c }}>
                    <span className={`block p-[1.6cqw] text-[2.2cqw] ${["#b7afdc", "#e9e2d3"].includes(c) ? "text-ink" : "text-ivory"}`}>مشروع {n + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* skills */}
            <div className="h-1/3 px-[5cqw] pt-[1cqw]">
              <p className="latin text-[3.2cqw] text-violet-deep">Skills & achievements</p>
              <div className="mt-[2cqw] flex flex-wrap gap-[1.6cqw]">
                {["مهارة ١", "مهارة ٢", "مهارة ٣", "مهارة ٤", "مهارة ٥"].map((s) => (
                  <span key={s} className="rounded-full border border-ink/30 px-[2.6cqw] py-[0.9cqw] text-[2.5cqw]">{s}</span>
                ))}
              </div>
              <ul className="mt-[3cqw] space-y-[1.8cqw]">
                {["إنجاز أول", "إنجاز ثانٍ", "إنجاز ثالث"].map((s, n) => (
                  <li key={s} className="flex items-center gap-[2cqw] text-[2.6cqw]">
                    <span className="latin w-[4cqw] text-violet-deep">0{n + 1}</span>
                    <span className="h-px flex-1 bg-ink/20" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.85rem] text-ivory/60">جرّب التبديل بين الصفحات — هذه معاينة تفاعلية</p>
    </div>
  );
}

/* ═════════════════════════ 3 · Idea → website ═════════════════════════ */

function Sketch() {
  return (
    <div className="absolute inset-0 bg-[#ece6d8] text-ink" style={{ containerType: "inline-size" }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" fill="none" preserveAspectRatio="none" aria-hidden>
        <g stroke="#292820" strokeWidth="1.4" strokeDasharray="5 5" opacity=".7">
          <rect x="20" y="20" width="360" height="260" />
          <path d="M20 54h360" />
          <rect x="40" y="76" width="170" height="26" />
          <rect x="40" y="110" width="120" height="14" />
          <rect x="40" y="140" width="80" height="26" rx="13" />
          <rect x="240" y="76" width="120" height="110" />
          <path d="M240 76l120 110M360 76 240 186" opacity=".5" />
          <rect x="40" y="210" width="100" height="56" /><rect x="150" y="210" width="100" height="56" /><rect x="260" y="210" width="100" height="56" />
        </g>
        <path d="M60 36c20-6 40 6 60 0" stroke="#6b61a6" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="latin absolute start-[6%] top-[11%] -rotate-3 text-[5.6cqw] text-violet-deep">the idea ✎</span>
    </div>
  );
}

function Polished() {
  return (
    <div className="absolute inset-0 bg-ivory text-ink" style={{ containerType: "inline-size" }}>
      <div className="flex items-center justify-between px-[7%] py-[3.4cqw]">
        <span className="latin-caps text-[2.6cqw] !tracking-[0.3em]">Brand</span>
        <div className="flex gap-[3cqw] text-[2.4cqw] text-ink-soft"><span>الرئيسية</span><span>خدماتنا</span><span>تواصل</span></div>
      </div>
      <div className="absolute inset-x-[7%] top-[22%] flex items-center justify-between">
        <div>
          <p className="latin text-[3cqw] text-violet-deep">Your idea, live.</p>
          <p className="font-display text-[8.4cqw] font-bold leading-[1.4]">فكرتك<br />بحضور يليق</p>
          <span className="mt-[2cqw] inline-block rounded-full bg-ink px-[3.6cqw] py-[1.2cqw] text-[2.5cqw] text-ivory">ابدأ الآن</span>
        </div>
        <div className="h-[36cqw] w-[26cqw] rounded-t-[999px] bg-gradient-to-br from-[#a59cd3] to-violet-deep">
          <div className="mx-auto mt-[18cqw] h-[9cqw] w-[9cqw] rounded-full bg-ivory/90" />
        </div>
      </div>
      <div className="absolute inset-x-[7%] bottom-[5%] grid grid-cols-3 gap-[2.4cqw]">
        {["#292820", "#b7afdc", "#e9e2d3"].map((c) => <div key={c} className="h-[9cqw] rounded-[0.6cqw]" style={{ background: c }} />)}
      </div>
    </div>
  );
}

export function IdeaReveal() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(55); // % of width showing the sketch, measured from the RIGHT edge (RTL start)
  const dragging = useRef(false);
  const touched = useRef(false);

  // small "hint" sweep the first time it scrolls into view
  useEffect(() => {
    const el = ref.current; if (!el || reduce) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || touched.current) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        if (touched.current) return;
        const k = Math.min(1, (t - t0) / 2200);
        setP(55 + Math.sin(k * Math.PI * 2) * 28 * (1 - k * 0.3));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const setFromX = (x: number) => {
    const r = ref.current!.getBoundingClientRect();
    setP(Math.max(4, Math.min(96, ((r.right - x) / r.width) * 100)));
  };
  const down = (e: RPointerEvent) => { touched.current = true; dragging.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); setFromX(e.clientX); };
  const move = (e: RPointerEvent) => { if (dragging.current) setFromX(e.clientX); };
  const up = () => { dragging.current = false; };

  return (
    <div className="mx-auto w-full max-w-[38rem]">
      <div
        ref={ref}
        className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-md border border-ivory/20 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-violet-soft"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      >
        <Polished />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${100 - p}%)` }}>
          <Sketch />
        </div>
        {/* handle */}
        <div className="pointer-events-none absolute inset-y-0 w-px bg-violet" style={{ insetInlineStart: `${p}%` }}>
          <span className="absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-violet bg-ink text-violet-soft [inset-inline-start:-1.375rem]" aria-hidden>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
          </span>
        </div>
        <span className="latin pointer-events-none absolute bottom-3 end-4 rounded-full bg-ink/80 px-3 py-0.5 text-sm text-ivory">Website</span>
        <span className="latin pointer-events-none absolute bottom-3 start-4 rounded-full bg-ivory/90 px-3 py-0.5 text-sm text-ink">Idea</span>
        {/* keyboard / screen-reader control */}
        <input
          type="range" min={4} max={96} step={2} value={Math.round(p)}
          onChange={(e) => { touched.current = true; setP(Number(e.target.value)); }}
          aria-label="اسحب لتحويل الفكرة إلى موقع"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ pointerEvents: "none" }}
        />
      </div>
      <p className="mt-4 text-center text-[0.85rem] text-ivory/60">اسحب المؤشر: من فكرة مرسومة إلى موقع حقيقي</p>
    </div>
  );
}

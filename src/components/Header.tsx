"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label="ELOR — الصفحة الرئيسية" className={`group inline-flex items-baseline gap-1 ${className}`}>
      <span className="latin-caps text-[1.55rem] !tracking-[0.34em] font-semibold">ELOR</span>
      <span className="h-1.5 w-1.5 rounded-full bg-violet transition-transform duration-500 group-hover:scale-150" aria-hidden />
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section in view
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // lock scroll while the mobile menu is open
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop(); else lenis?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; lenis?.start(); };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${
          scrolled && !open ? "border-b border-ink/10 bg-ivory/92 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1500px] items-center justify-between px-[var(--pad-x)]">
          <Logo className={open ? "text-ivory " : ""} />

          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`u-link text-[0.98rem] ${n.label === "Portfolio" ? "latin !text-[1.25rem] !not-italic" : ""}`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="btn btn-ghost hidden !py-2.5 !px-5 !text-[0.92rem] lg:inline-flex"><span>ابدأ فكرتك</span></a>
            <button
              type="button"
              className={` grid h-11 w-11 place-items-center lg:hidden ${open ? "text-ivory" : ""}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="القائمة"
            className="on-dark fixed inset-0 z-[45] flex flex-col justify-center bg-ink px-[var(--pad-x)] text-ivory lg:hidden"
            initial={{ clipPath: "circle(0% at 90% 4%)" }}
            animate={{ clipPath: "circle(150% at 90% 4%)" }}
            exit={{ clipPath: "circle(0% at 90% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.3 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-5 border-b border-ivory/10 py-4 font-display text-[2.4rem] font-semibold"
                  >
                    <span className="num w-8 text-base text-violet-soft">0{i + 1}</span>
                    <span className={n.label === "Portfolio" ? "latin text-[2.6rem]" : ""}>{n.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="latin mt-10 text-xl text-violet-soft">Let’s make something beautiful.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

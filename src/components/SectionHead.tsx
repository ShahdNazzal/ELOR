import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Editorial section opener: "01 — About" + big Arabic title. */
export function SectionHead({
  no, en, children, dark = false, className = "",
}: { no: string; en: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Reveal>
        <div className={`flex items-center gap-4 ${dark ? "text-violet-soft" : "text-violet-deep"}`}>
          <span className="num text-lg tracking-[0.2em]">{no}</span>
          <span className="h-px w-12 bg-current opacity-60" aria-hidden />
          <span className="latin-caps text-[0.8rem]">{en}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1.35] font-semibold">{children}</h2>
      </Reveal>
    </div>
  );
}

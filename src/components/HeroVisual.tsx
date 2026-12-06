"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** Pure-CSS stand-in: shown while 3D loads, and permanently if WebGL is unavailable. */
function PosterVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-[78%] w-[78%] max-w-[520px]">
        <div className="absolute end-[4%] top-[8%] h-[56%] w-[78%] rounded-md bg-ink shadow-[0_30px_60px_-25px_rgba(41,40,32,.6)] -rotate-[6deg]">
          <div className="m-[3%] h-[92%] rounded-sm bg-ivory p-4">
            <div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-ivory-line" /><i className="h-2 w-2 rounded-full bg-ivory-line" /><i className="h-2 w-2 rounded-full bg-ivory-line" /></div>
            <div className="mt-5 flex items-end justify-between">
              <div className="h-24 w-16 rounded-t-full bg-gradient-to-b from-violet-soft to-violet-deep" />
              <div className="space-y-2 text-end"><div className="ms-auto h-3 w-28 rounded bg-ink" /><div className="ms-auto h-2 w-20 rounded bg-violet" /></div>
            </div>
          </div>
        </div>
        <div className="absolute start-[6%] bottom-[4%] h-[62%] w-[42%] rounded-md border border-ink/70 bg-ivory p-3 shadow-[0_30px_60px_-25px_rgba(41,40,32,.55)] rotate-[7deg]">
          <div className="mx-auto h-[46%] w-[62%] rounded-t-full bg-gradient-to-b from-violet to-violet-deep" />
          <p className="latin mt-3 text-center text-lg leading-none text-ink">You’re invited</p>
        </div>
      </div>
    </div>
  );
}

export function HeroVisual() {
  const reduce = usePrefersReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => { setSupported(hasWebGL()); }, []);

  // pause rendering when the hero is off-screen or the tab is hidden
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const vis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  return (
    <div ref={boxRef} className="absolute inset-0">
      <div className={`transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}>
        <PosterVisual />
      </div>
      {supported && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} data-ready={ready ? "1" : "0"} id="hero-canvas">
          <HeroScene active={visible && tabVisible} reduce={reduce} onReady={onReady} />
        </div>
      )}
    </div>
  );
}

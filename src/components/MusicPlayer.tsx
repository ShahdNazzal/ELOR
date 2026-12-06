"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/**
 * Optional ambient music.
 *  • Never autoplays — playback starts only from the user's tap/click.
 *  • Play / pause + mute. Pauses automatically when the tab is hidden.
 *  • Works on iOS/Android (play() is called directly inside the click handler).
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlaying = useRef(false);
  const fadeRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  const fadeTo = useCallback((target: number, ms = 1400, done?: () => void) => {
    const a = audioRef.current; if (!a) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = a.volume, t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      try { a.volume = from + (target - from) * k; } catch { /* iOS ignores volume */ }
      if (k < 1) fadeRef.current = requestAnimationFrame(step); else done?.();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  // keep React state in sync with the real element (hardware keys, lock screen controls…)
  useEffect(() => {
    const a = audioRef.current; if (!a) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onErr = () => { setFailed(true); setPlaying(false); };
    a.addEventListener("play", onPlay); a.addEventListener("pause", onPause); a.addEventListener("error", onErr);
    return () => { a.removeEventListener("play", onPlay); a.removeEventListener("pause", onPause); a.removeEventListener("error", onErr); };
  }, []);

  // pause when the tab is hidden, resume if it was playing
  useEffect(() => {
    const onVis = () => {
      const a = audioRef.current; if (!a) return;
      if (document.hidden) { wasPlaying.current = !a.paused; a.pause(); }
      else if (wasPlaying.current) { a.play().catch(() => {}); wasPlaying.current = false; }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const toggle = async () => {
    const a = audioRef.current; if (!a) return;
    if (!a.paused) {
      fadeTo(0, 500, () => a.pause());
      return;
    }
    try {
      try { a.volume = 0; } catch { /* iOS */ }
      await a.play();               // must be called synchronously from the user gesture
      setFailed(false);
      fadeTo(site.music.volume, 1600);
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: site.music.title, artist: "ELOR" });
        navigator.mediaSession.setActionHandler("play", () => a.play());
        navigator.mediaSession.setActionHandler("pause", () => a.pause());
      }
    } catch {
      setFailed(true);
    }
  };

  const toggleMute = () => {
    const a = audioRef.current; if (!a) return;
    a.muted = !a.muted; setMuted(a.muted);
  };

  return (
    <div
      role="group"
      aria-label="موسيقى الخلفية"
      className="fixed bottom-4 start-4 z-40 flex items-center gap-1 rounded-full border border-ink/15 bg-ivory/85 p-1 text-ink shadow-[0_10px_30px_-12px_rgba(41,40,32,0.35)] backdrop-blur-md sm:bottom-6 sm:start-6"
    >
      <audio ref={audioRef} src={site.music.src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "إيقاف الموسيقى مؤقتاً" : "تشغيل الموسيقى"}
        className="group flex h-11 items-center gap-3 rounded-full ps-4 pe-4 sm:pe-5 transition-colors hover:bg-ink hover:text-ivory"
        title={failed ? "تعذّر تحميل الملف الصوتي" : site.music.title}
      >
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <i
              key={i}
              className="block h-full w-[3px] origin-bottom rounded-full bg-violet group-hover:bg-violet-soft"
              style={{
                transform: playing ? undefined : "scaleY(0.25)",
                animation: playing ? `eq ${0.9 + i * 0.17}s ease-in-out ${i * 0.12}s infinite` : "none",
              }}
            />
          ))}
        </span>
        <span className="hidden text-[0.9rem] font-medium sm:inline">{playing ? "إيقاف" : "موسيقى"}</span>
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
        )}
      </button>
      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={muted}
        aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
        className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink hover:text-ivory"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></>}
        </svg>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{failed ? "تعذّر تشغيل الموسيقى" : playing ? "الموسيقى تعمل" : "الموسيقى متوقفة"}</span>
    </div>
  );
}

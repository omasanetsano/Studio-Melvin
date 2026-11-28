"use client";

import Image from "next/image";
import { Arrow } from "@/components/arrow";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/site";

// Editorial layout: photos keep their own proportions in staggered columns.
// Selecting one opens a fullscreen viewer with previous/next, keys and swipe.
export function CollectionGallery({ title, photos }: { title: string; photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touch = useRef(0);
  const count = photos.length;
  const move = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.classList.add("menu-open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.classList.remove("menu-open"); window.removeEventListener("keydown", onKey); lastFocus.current?.focus(); };
  }, [open, move]);

  const show = (i: number, el: HTMLElement) => { lastFocus.current = el; setOpen(i); };
  const photo = open === null ? null : photos[open];

  return (
    <>
      <div className="editorial">
        {photos.map((p, i) => (
          <button key={p.src} className={`editorial-item ${p.width > p.height ? "is-wide" : ""}`} onClick={(e) => show(i, e.currentTarget)} aria-label={`Open photograph ${i + 1} of ${count}`}>
            <Image src={p.src} alt={`${title}, photograph ${i + 1}`} width={p.width} height={p.height}
              sizes={p.width > p.height ? "(max-width: 760px) 100vw, 66vw" : "(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw"}
              placeholder="blur" blurDataURL={p.blur} />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {photo && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title}, photograph ${open! + 1} of ${count}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1); }}
          >
            <div className="lightbox-bar">
              <span>{title} · {String(open! + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
              <button onClick={() => setOpen(null)} aria-label="Close" autoFocus>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={photo.src} className="lightbox-frame" initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
                <Image src={photo.src} alt={`${title}, photograph ${open! + 1}`} fill sizes="100vw" quality={85} placeholder="blur" blurDataURL={photo.blur} style={{ objectFit: "contain" }} />
              </motion.div>
            </AnimatePresence>
            <button className="lightbox-nav prev" onClick={() => move(-1)} aria-label="Previous photograph"><Arrow dir="left" size="20px" /></button>
            <button className="lightbox-nav next" onClick={() => move(1)} aria-label="Next photograph"><Arrow dir="right" size="20px" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

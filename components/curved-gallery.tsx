"use client";

import Image from "next/image";
import { Arrow } from "@/components/arrow";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Collection } from "@/content/site";

// The six collections on a concave curve: drag, swipe, wheel or arrow keys move it,
// and it drifts slowly when idle. Positions are written straight to the DOM each frame.
const REPEAT = 3; // render the set three times so the loop never shows a gap

export function CurvedGallery({ collections }: { collections: Collection[] }) {
  const items = Array.from({ length: REPEAT }, () => collections).flat();
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const state = useRef({ offset: 0, target: 0, step: 300, radius: 1200, dragging: false, startX: 0, startTarget: 0, moved: 0, lastX: 0, lastT: 0, velocity: 0, hover: false, reduced: false });
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const measure = useCallback(() => {
    const el = cards.current[0];
    if (!el) return;
    const w = el.offsetWidth;
    const s = state.current;
    s.step = w + Math.max(16, w * 0.09);
    s.radius = window.innerWidth < 700 ? Math.max(window.innerWidth * 0.52, 190) : Math.max(window.innerWidth * 0.7, 600);
  }, []);

  useEffect(() => {
    const s = state.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    measure();
    window.addEventListener("resize", measure);
    let raf = 0;
    const n = items.length;
    const tick = () => {
      if (!s.dragging && !s.hover && !s.reduced) s.target += 0.18; // idle drift
      s.offset += (s.target - s.offset) * (s.dragging ? 0.35 : 0.075);
      const total = n * s.step;
      let best = 0, bestDist = Infinity;
      for (let i = 0; i < n; i++) {
        const el = cards.current[i];
        if (!el) continue;
        let x = i * s.step - s.offset;
        x = ((x % total) + total) % total;
        if (x > total / 2) x -= total;
        const theta = x / s.radius;
        const visible = Math.abs(theta) < 1.25;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;
        const tx = s.radius * Math.sin(theta);
        const tz = s.radius * (1 - Math.cos(theta)) * 0.85;
        el.style.transform = `translate3d(${tx}px,0,${tz}px) rotateY(${-theta}rad)`;
        el.style.zIndex = String(1000 - Math.round(Math.abs(x)));
        if (Math.abs(x) < bestDist) { bestDist = Math.abs(x); best = i % collections.length; }
      }
      if (best !== activeRef.current) { activeRef.current = best; setActive(best); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const el = stage.current!;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      e.preventDefault();
      s.target += d * 0.9;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", measure); el.removeEventListener("wheel", onWheel); };
  }, [items.length, collections.length, measure]);

  const snap = () => {
    const s = state.current;
    s.target = Math.round(s.target / s.step) * s.step;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true; s.startX = e.clientX; s.startTarget = s.target; s.moved = 0; s.lastX = e.clientX; s.lastT = performance.now(); s.velocity = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.startX;
    s.moved = Math.max(s.moved, Math.abs(dx));
    s.target = s.startTarget - dx * 1.4;
    const now = performance.now();
    s.velocity = (e.clientX - s.lastX) / Math.max(1, now - s.lastT);
    s.lastX = e.clientX; s.lastT = now;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.target -= s.velocity * 260; // a little inertia
    snap();
    // A tap (not a drag) opens the card under the pointer.
    if (s.moved < 6) {
      const hit = document.elementsFromPoint(e.clientX, e.clientY).find((n) => (n as HTMLElement).dataset?.slug);
      if (hit) router.push(`/portfolio/${(hit as HTMLElement).dataset.slug}`);
    }
  };
  const go = (dir: number) => { const s = state.current; s.target += dir * s.step; snap(); };
  const current = collections[active];

  return (
    <section className="curved" aria-roledescription="carousel" aria-label="Portfolio collections">
      <div
        ref={stage} className="curved-stage" tabIndex={0}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        onMouseEnter={() => (state.current.hover = true)} onMouseLeave={() => (state.current.hover = false)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); if (e.key === "Enter") router.push(`/portfolio/${current.slug}`); }}
        aria-label="Drag, scroll or use the arrow keys to browse collections. Press Enter to open."
      >
        <div className="curved-track">
          {items.map((c, i) => (
            <Link
              key={`${c.slug}-${i}`} href={`/portfolio/${c.slug}`} data-slug={c.slug}
              ref={(el) => { cards.current[i] = el; }}
              className="curved-card" draggable={false} tabIndex={-1} aria-hidden={i >= collections.length}
              onClick={(e) => e.preventDefault()}
            >
              <Image src={c.cover.src} alt={`${c.title}, cover photograph`} width={c.cover.width} height={c.cover.height}
                sizes="(max-width: 700px) 60vw, 22vw" placeholder="blur" blurDataURL={c.cover.blur} priority={i < collections.length} draggable={false} />
            </Link>
          ))}
        </div>
      </div>
      <div className="curved-caption" aria-live="polite">
        <button onClick={() => go(-1)} aria-label="Previous collection"><Arrow dir="left" size="18px" /></button>
        <Link href={`/portfolio/${current.slug}`}>
          <small>{current.number} / {String(collections.length).padStart(2, "0")}</small>
          <strong>{current.title}</strong>
          <em>View collection</em>
        </Link>
        <button onClick={() => go(1)} aria-label="Next collection"><Arrow dir="right" size="18px" /></button>
      </div>
    </section>
  );
}

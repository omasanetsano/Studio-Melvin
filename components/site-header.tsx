"use client";

import { SocialIcon } from "@/components/social-icon";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;
// Pages that sit on a maroon background get the light header.
const darkRoutes = ["/about"];

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand ${light ? "is-light" : ""}`} aria-label="Studio Melvin, home">
      <Image src={light ? "/brand/mark-white.png" : "/brand/mark-red.png"} alt="" width={28} height={28} priority />
      <span>STUDIO MELVIN</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dark = darkRoutes.includes(pathname);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className={`site-header ${dark ? "is-dark" : ""}`}>
        <Brand light={dark} />
        <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-menu">
          <span /><span /><span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu" className="menu" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="menu-head">
              <Brand light />
              <button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu" autoFocus>
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
            </div>
            <nav className="menu-nav" aria-label="Main">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease }}>
                  <Link href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined}>
                    <small>{String(i + 1).padStart(2, "0")}</small>{item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <span>{site.location}</span>
              <div>
                {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className={`social-link ${s.label === "X" ? "icon-only" : ""}`} aria-label={s.label === "X" ? "Studio Melvin on X" : undefined}><SocialIcon name={s.label} />{s.label === "X" ? null : s.label}</a>)}
                <a href={`mailto:${site.email}`}>Email <Arrow /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

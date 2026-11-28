import { SocialIcon } from "@/components/social-icon";
import { Arrow } from "@/components/arrow";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { about, booking, portrait, site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.photographer}, the photographer behind Studio Melvin in ${site.location}.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  const p = portrait(about.portrait);
  return (
    <main className="about">
      <Link href="/" className="about-close" aria-label="Close and return home">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
      </Link>
      <div className="about-inner">
        <div className="about-copy">
          <Reveal><h1>{site.photographer.toUpperCase()}</h1></Reveal>
          <Reveal delay={0.08}><p className="about-meta">Based in {site.location} · {about.availability}</p></Reveal>
          {about.paragraphs.map((t, i) => <Reveal key={i} delay={0.14 + i * 0.06}><p className="about-text">{t}</p></Reveal>)}
          <Reveal delay={0.3}>
            <div className="about-links">
              <a href={booking.session} target="_blank" rel="noreferrer">Book a session <Arrow /></a>
              <a href={whatsappLink("Hello Melvin, I'd like to talk about a project.")} target="_blank" rel="noreferrer">Enquire on WhatsApp <Arrow /></a>
              <a href={`mailto:${site.email}`}>Email <Arrow /></a>
              {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="social-link"><SocialIcon name={s.label} />{s.label}</a>)}
            </div>
          </Reveal>
        </div>
        <Reveal className="about-portrait" delay={0.1}>
          <Image src={p.src} alt={`Portrait of ${site.photographer}`} width={p.width} height={p.height} sizes="(max-width: 860px) 90vw, 34vw" placeholder="blur" blurDataURL={p.blur} priority />
        </Reveal>
      </div>
    </main>
  );
}

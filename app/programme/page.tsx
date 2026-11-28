import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { about, formatNaira, instructor, manhattan, portrait, programme } from "@/content/site";

export const metadata: Metadata = {
  title: "Photography Programme",
  description: `${programme.name} at ${programme.institute}: a 12-week photography course in Abuja, online or physical. Core ${formatNaira(programme.packages[0].price)}, Video Specialist ${formatNaira(programme.packages[1].price)}.`,
  alternates: { canonical: "/programme" },
};

export default function Programme() {
  const studio = portrait(manhattan.image);
  const me = portrait(about.portrait);
  return (
    <main className="page programme">
      <section className="programme-hero">
        <div className="programme-hero-copy">
          <Image src="/brand/mark-red.png" alt="" width={44} height={44} />
          <p className="eyebrow">{programme.institute}</p>
          <h1>{programme.name}</h1>
          <p className="tagline">{programme.tagline}</p>
          <ul className="facts">
            <li><strong>{programme.duration}</strong><span>Duration</span></li>
            <li><strong>{programme.formats.join(" & ")}</strong><span>Learning formats</span></li>
            <li><strong>From {formatNaira(programme.packages[0].price)}</strong><span>Two programmes</span></li>
          </ul>
          <a href="#packages" className="button">View programmes &amp; prices</a>
        </div>
        <div className="programme-hero-image">
          <Image src={studio.src} alt="The Studio Melvin studio set with lighting and backdrop" width={studio.width} height={studio.height} sizes="(max-width: 900px) 100vw, 55vw" placeholder="blur" blurDataURL={studio.blur} priority />
        </div>
      </section>

      <section className="programme-about">
        <Reveal><h2>About the programme</h2></Reveal>
        <div>{programme.description.map((t, i) => <Reveal key={i} delay={i * 0.05}><p>{t}</p></Reveal>)}</div>
      </section>

      <section className="instructor" aria-labelledby="instructor-title">
        <Reveal className="instructor-image">
          <Image src={me.src} alt="Melvin, photographer and founder of Studio Melvin" width={me.width} height={me.height} sizes="(max-width: 900px) 100vw, 40vw" placeholder="blur" blurDataURL={me.blur} />
        </Reveal>
        <div className="instructor-copy">
          <Reveal><p className="eyebrow">Your instructor</p></Reveal>
          <Reveal><h2 id="instructor-title">{instructor.heading}</h2></Reveal>
          {instructor.paragraphs.map((t, i) => <Reveal key={i} delay={0.05 + i * 0.05}><p>{t}</p></Reveal>)}
          <Reveal delay={0.15}>
            <ul className="instructor-facts">
              <li><strong>{instructor.since}</strong><span>Started in a photography class</span></li>
              <li><strong>{instructor.now}</strong><span>CEO &amp; Creative Director, Studio Melvin</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="curriculum" aria-labelledby="curriculum-title">
        <Reveal><h2 id="curriculum-title">Twelve weeks, three stages</h2></Reveal>
        <ol>
          {programme.curriculum.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li>
                <span className="stage-num">{String(i + 1).padStart(2, "0")}</span>
                <p className="stage-weeks">{s.weeks}</p>
                <h3>{s.title}</h3>
                <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="outcomes">
        <Reveal><h2>What you leave with</h2></Reveal>
        <ul>{programme.outcomes.map((o, i) => <Reveal key={o} delay={i * 0.06}><li><span>{String(i + 1).padStart(2, "0")}</span>{o}</li></Reveal>)}</ul>
      </section>

      <section className="packages" id="packages" aria-labelledby="packages-title">
        <Reveal><h2 id="packages-title">Choose your programme</h2></Reveal>
        <div className="package-grid">
          {programme.packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1} className={`package ${p.id === "video" ? "is-dark" : ""}`}>
              <p className="eyebrow">{programme.duration} · {programme.formats.join(" or ")}</p>
              <h3>{p.name}</h3>
              <p className="price">{formatNaira(p.price)}</p>
              <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link href={`/contact?topic=${p.id}#enquire`} className="button">{p.cta}</Link>
            </Reveal>
          ))}
        </div>
        <p className="packages-note">Schedules, start dates and enrolment are confirmed directly with Studio Melvin when you enquire.</p>
      </section>
      <SiteFooter />
    </main>
  );
}

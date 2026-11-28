import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { collections } from "@/content/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Six photography collections by Studio Melvin, Abuja: editorial portraits, fashion and conceptual sets.",
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Portfolio</p>
        <h1>Six collections</h1>
      </header>
      <div className="collection-index">
        {collections.map((c, i) => (
          <Reveal key={c.slug} className={`index-card ${i % 3 === 1 ? "is-low" : ""}`} delay={(i % 3) * 0.08}>
            <Link href={`/portfolio/${c.slug}`}>
              <div className="index-image">
                <Image src={c.cover.src} alt={`${c.title}, cover photograph`} width={c.cover.width} height={c.cover.height}
                  sizes="(max-width: 760px) 100vw, 33vw" placeholder="blur" blurDataURL={c.cover.blur} />
              </div>
              <div className="index-meta">
                <span>{c.number}</span>
                <h2>{c.title}</h2>
                <span>{c.photos.length} photographs</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}

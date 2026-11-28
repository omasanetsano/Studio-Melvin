import Link from "next/link";
import { CurvedGallery } from "@/components/curved-gallery";
import { collections, site } from "@/content/site";

export default function Home() {
  return (
    <main className="home">
      <h1 className="sr-only">Studio Melvin, photographer in {site.location}</h1>
      <CurvedGallery collections={collections} />
      <nav className="home-links" aria-label="Explore">
        <Link href="/portfolio">Portfolio ↗</Link>
        <Link href="/programme">Photography Programme ↗</Link>
        <Link href="/about">About ↗</Link>
        <a href={site.socials[0].href} target="_blank" rel="noreferrer">Instagram ↗</a>
      </nav>
    </main>
  );
}

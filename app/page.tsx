import { SocialIcon } from "@/components/social-icon";
import { Arrow } from "@/components/arrow";
import Link from "next/link";
import { CurvedGallery } from "@/components/curved-gallery";
import { Credits } from "@/components/credits";
import { booking, collections, site } from "@/content/site";

export default function Home() {
  return (
    <main className="home">
      <h1 className="sr-only">Studio Melvin, photographer in {site.location}</h1>
      <CurvedGallery collections={collections} />
      <nav className="home-links" aria-label="Explore">
        <Link href="/portfolio">Portfolio <Arrow /></Link>
        <Link href="/programme">Photography Programme <Arrow /></Link>
        <Link href="/about">About <Arrow /></Link>
        <a href={booking.session} target="_blank" rel="noreferrer">Book a session <Arrow /></a>
        <a href={site.socials[0].href} target="_blank" rel="noreferrer" className="social-link"><SocialIcon name="Instagram" />Instagram</a>
      </nav>
      <Credits tone="light" className="home-credits" />
    </main>
  );
}

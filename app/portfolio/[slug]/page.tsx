import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Arrow } from "@/components/arrow";
import { notFound } from "next/navigation";
import { CollectionGallery } from "@/components/collection-gallery";
import { SiteFooter } from "@/components/site-footer";
import { collections } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) return {};
  const description = c.description || `${c.title}: a photography collection by Studio Melvin, Abuja. ${c.photos.length} photographs.`;
  return {
    title: c.title,
    description,
    alternates: { canonical: `/portfolio/${c.slug}` },
    openGraph: { title: `${c.title} · Studio Melvin`, description, images: [{ url: c.cover.src, width: c.cover.width, height: c.cover.height }] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const index = collections.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const c = collections[index];
  const prev = collections[(index - 1 + collections.length) % collections.length];
  const next = collections[(index + 1) % collections.length];

  return (
    <main className="page collection">
      <header className="collection-head">
        <Link href="/portfolio" className="back"><Arrow dir="left" size="0.8em" /> All collections</Link>
        <div className="collection-title">
          <span>{c.number} / {String(collections.length).padStart(2, "0")}</span>
          <h1>{c.title}</h1>
          {c.description && <p>{c.description}</p>}
          <span>{c.photos.length} photographs</span>
        </div>
      </header>
      <CollectionGallery title={c.title} photos={c.photos} />
      <nav className="collection-next" aria-label="Other collections">
        <Link href={`/portfolio/${prev.slug}`} className="neighbour">
          <span>Previous</span><strong>{prev.title}</strong>
        </Link>
        <Link href={`/portfolio/${next.slug}`} className="neighbour next">
          <div className="neighbour-image">
            <Image src={next.cover.src} alt="" width={next.cover.width} height={next.cover.height} sizes="240px" placeholder="blur" blurDataURL={next.cover.blur} />
          </div>
          <span>Next collection</span><strong>{next.title}</strong>
        </Link>
      </nav>
      <SiteFooter />
    </main>
  );
}

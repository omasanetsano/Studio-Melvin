import { SocialIcon } from "@/components/social-icon";
import { Arrow } from "@/components/arrow";
import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/enquiry-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { booking, manhattan, portrait, site, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book Studio Melvin for photography, commercial projects, collaborations, MANHATTAN studio hire or the Photography Programme.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ topic?: string }> };

export default async function Contact({ searchParams }: Props) {
  const { topic } = await searchParams;
  const studio = portrait(manhattan.image);
  const melvin = portrait("STM_9116-Edit.jpg");
  return (
    <main className="page contact">
      <section className="contact-head">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s make something worth remembering.</h1>
          <p className="lede">Photography bookings, commercial projects, brand collaborations, creative partnerships, studio hire and Photography Programme enquiries.</p>
          <div className="contact-direct">
            <a className="button" href={booking.session} target="_blank" rel="noreferrer">Book a session</a>
            <a className="button is-outline" href={whatsappLink("Hello Studio Melvin, ")} target="_blank" rel="noreferrer">WhatsApp {site.whatsappDisplay}</a>
            <a className="text-button" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="contact-socials">
            {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="social-link"><SocialIcon name={s.label} />{s.label}</a>)}
          </div>
        </div>
        <div className="contact-portrait">
          <Image src={melvin.src} alt={`${site.photographer} in the studio`} width={melvin.width} height={melvin.height} sizes="(max-width: 900px) 80vw, 30vw" placeholder="blur" blurDataURL={melvin.blur} priority />
        </div>
      </section>

      <section className="contact-form" id="enquire">
        <Reveal><h2>Send an enquiry</h2></Reveal>
        <EnquiryForm initialTopic={topic} />
      </section>

      <section className="manhattan">
        <Reveal className="manhattan-image">
          <Image src={studio.src} alt="Inside MANHATTAN by Studio Melvin" width={studio.width} height={studio.height} sizes="(max-width: 900px) 100vw, 60vw" placeholder="blur" blurDataURL={studio.blur} />
        </Reveal>
        <Reveal className="manhattan-copy">
          <p className="eyebrow">The studio</p>
          <h2>MANHATTAN</h2>
          <p>{manhattan.description}</p>
          <a className="button is-light" href={booking.studio} target="_blank" rel="noreferrer">Book the studio <Arrow /></a>
        </Reveal>
      </section>
      <SiteFooter />
    </main>
  );
}

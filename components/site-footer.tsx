import Link from "next/link";
import Image from "next/image";
import { SocialIcon } from "@/components/social-icon";
import { booking, collections, credits, nav, site, whatsappLink } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Image src="/brand/logo-stacked-white.png" alt="Studio Melvin" width={180} height={100} />
          <p>Photography, MANHATTAN studio and The Institute of Visual Arts. {site.location}.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h2>Studio</h2>
            {nav.slice(1).map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          </div>
          <div>
            <h2>Portfolio</h2>
            {collections.map((c) => <Link key={c.slug} href={`/portfolio/${c.slug}`}>{c.title}</Link>)}
          </div>
          <div>
            <h2>Book &amp; contact</h2>
            <a href={booking.session} target="_blank" rel="noreferrer">Book a session</a>
            <a href={booking.studio} target="_blank" rel="noreferrer">Book MANHATTAN studio</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={`mailto:${site.email}`}>Email</a>
            {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="social-link"><SocialIcon name={s.label} />{s.label}</a>)}
          </div>
        </div>
      </div>
      <div className="footer-credits">
        <a href={credits.sponsor.href} target="_blank" rel="noreferrer" className="sponsor" aria-label="Sponsored by BookDex">
          <span>Sponsored by</span>
          <Image src={credits.sponsor.logo} alt="BookDex" width={627} height={144} />
        </a>
        <a href={credits.builder.href} target="_blank" rel="noreferrer" className="builder">
          Website by <strong>{credits.builder.name}</strong>
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Studio Melvin</span>
        <span>{site.location}</span>
      </div>
    </footer>
  );
}

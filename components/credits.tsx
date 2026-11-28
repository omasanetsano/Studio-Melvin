import Image from "next/image";
import { credits } from "@/content/site";

// "Sponsored by BookDex" and "Website by …", on dark (footer) or light (home) backgrounds.
export function Credits({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={`credits is-${tone} ${className}`}>
      <a href={credits.sponsor.href} target="_blank" rel="noreferrer" className="sponsor" aria-label="Sponsored by BookDex">
        <span>Sponsored by</span>
        <Image src={tone === "dark" ? credits.sponsor.logo : "/partners/bookdex-dark.png"} alt="BookDex" width={627} height={144} />
      </a>
      <span className="credits-dot" aria-hidden />
      <a href={credits.builder.href} target="_blank" rel="noreferrer" className="builder">
        Website by <strong>{credits.builder.name}</strong>
      </a>
    </div>
  );
}

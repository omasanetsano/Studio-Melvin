import type { Metadata, Viewport } from "next";
import "@fontsource-variable/jost";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Studio Melvin · Photographer in Abuja", template: "%s · Studio Melvin" },
  description:
    "Studio Melvin is an Abuja photography studio creating portraits and editorial work, home of MANHATTAN studio space and The Institute of Visual Arts Photography Programme.",
  keywords: ["Studio Melvin", "Studio Melvin photography", "photographer in Abuja", "photography in Nigeria", "photography classes Abuja", "photography programme Nigeria", "Institute of Visual Arts"],
  openGraph: { type: "website", siteName: "Studio Melvin", locale: "en_NG", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/mark-red.png", apple: "/apple-icon.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f4f2ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <div id="main">{children}</div>
      </body>
    </html>
  );
}

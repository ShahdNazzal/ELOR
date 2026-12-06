import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";




export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: "ELOR",
  keywords: [
    "ELOR", "تصميم مواقع", "دعوات إلكترونية", "دعوات زفاف رقمية", "موقع شخصي",
    "بورتفوليو", "استوديو إبداعي", "الأردن", "web design", "digital invitations",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_JO",
    siteName: "ELOR",
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F3EFE7",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ELOR",
  description: site.description,
  url: site.url,
  areaServed: "JO",
  inLanguage: "ar",
  sameAs: [site.instagram.url],
  serviceType: ["Website design", "Personal portfolio websites", "Digital invitations"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

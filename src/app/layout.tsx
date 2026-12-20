import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import "@/styles/chrome.css";
import "@/styles/stage.css";
import { RouteWipe, SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/ui/json-ld";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Analytics } from "@/components/layout/analytics";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { BackToTop } from "@/components/layout/back-to-top";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Intro } from "@/components/ui/logo";
import { WhatsAppFloat } from "@/components/ui/whatsapp";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.legalName,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.promise,
  // "./" resolves to the address of each page, so every page is its own canonical.
  alternates: { canonical: "./" },
  // Title and description are left out on purpose: social cards then use each page's own.
  openGraph: { type: "website", locale: "en_IN", url: "./", siteName: siteConfig.name },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-dvh" id="top">
        <a className="skip" href="#main-content">Skip to content</a>
        <Intro />
        <SmoothScroll />
        <RouteWipe />
        <ScrollProgress />
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
        <BackToTop />
        <WhatsAppFloat />
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": ["Organization", "ProfessionalService"],
                "@id": `${siteConfig.url}/#organization`,
                name: siteConfig.name,
                legalName: siteConfig.legalName,
                url: siteConfig.url,
                logo: `${siteConfig.url}/logo.png`,
                description: siteConfig.promise,
                email: siteConfig.contact.email,
                telephone: siteConfig.contact.phone.replace(/\s/g, ""),
                address: { "@type": "PostalAddress", addressLocality: siteConfig.contact.city, addressCountry: "IN" },
                areaServed: siteConfig.contact.areas.map((name) => ({ "@type": "City", name })),
                sameAs: Object.values(siteConfig.social).filter(Boolean),
                makesOffer: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: service.title, url: `${siteConfig.url}/services/${service.slug}` },
                })),
              },
              {
                "@type": "WebSite",
                "@id": `${siteConfig.url}/#website`,
                name: siteConfig.name,
                // Other names Google may show if "Technicians" alone is too general.
                alternateName: [siteConfig.legalName, new URL(siteConfig.url).hostname],
                url: siteConfig.url,
                publisher: { "@id": `${siteConfig.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}

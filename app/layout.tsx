import type { Metadata } from "next";
import "@fontsource-variable/bodoni-moda/index.css";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/jost/index.css";
import "@fontsource/great-vibes/index.css";
import "./globals.css";
import ClientLayout from "./components/ClientLayout";
import { LocaleProvider } from "./context/LocaleContext";

const SITE_URL = "https://www.istanbulzumbafestival.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "10th International Istanbul Zumba Festival | 7–10 May 2027",
  description:
    "10th International Istanbul Zumba Festival: 7–10 May 2027, Green Park Hotel Pendik Convention Center, Istanbul. Master classes, night parties, pool party and boat party. Tickets via WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "10th International Istanbul Zumba Festival",
    description: "7–10 May 2027 · Green Park Hotel Pendik, Istanbul · Tickets on WhatsApp",
    url: SITE_URL,
    siteName: "Istanbul Zumba Festival",
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "10th International Istanbul Zumba Festival – 7–10 May 2027" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "10th International Istanbul Zumba Festival",
    description: "7–10 May 2027 · Green Park Hotel Pendik, Istanbul",
    images: ["/og-image.jpg"],
  },
};

// Google'da etkinlik kartı için schema.org Event verisi
const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "10th International Istanbul Zumba Festival",
  description:
    "Four days of Zumba master classes, night parties, a pool party and a boat party with international presenters, celebrating the festival's 10th edition.",
  startDate: "2027-05-07",
  endDate: "2027-05-10",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${SITE_URL}/og-image.jpg`],
  url: SITE_URL,
  location: {
    "@type": "Place",
    name: "Green Park Hotel Pendik Convention Center",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kaynarca, Erol Kaya Cd No:204",
      addressLocality: "Pendik, İstanbul",
      postalCode: "34890",
      addressCountry: "TR",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "International Istanbul Zumba Festival",
    url: SITE_URL,
    sameAs: ["https://www.instagram.com/istanbulzumbafestival"],
  },
  performer: [
    { "@type": "Person", name: "William Flores" },
    { "@type": "Person", name: "Steve Boedt" },
    { "@type": "PerformingGroup", name: "Sisters Chiara & Maria" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />
        <LocaleProvider>
          <ClientLayout>{children}</ClientLayout>
        </LocaleProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "24/7 Car Recovery Birmingham | Call Now 07725 943641",
    template: "%s",
  },
  description:
    "Broken down in Birmingham? Car Recovery Birmingham is open 24 hours a day, every day. Call 07725 943641 now for emergency car recovery help.",
  authors: [{ name: "Car Recovery Birmingham", url: "https://carrecoverybirmingham.uk/" }],
  creator: "Car Recovery Birmingham",
  publisher: "Car Recovery Birmingham",
  alternates: {
    canonical: "https://carrecoverybirmingham.uk/",
    languages: { "en-GB": "https://carrecoverybirmingham.uk/" },
  },
  openGraph: {
    title: "24/7 Car Recovery Birmingham | Call Now 07725 943641",
    description:
      "Broken down in Birmingham? Car Recovery Birmingham is open 24 hours a day, every day. Call 07725 943641 now for emergency car recovery help.",
    url: "https://carrecoverybirmingham.uk/",
    siteName: "Car Recovery Birmingham",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Car Recovery Birmingham — Open 24 Hours. Call 07725 943641.",
        type: "image/jpeg",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Car Recovery Birmingham | Call Now 07725 943641",
    description:
      "Broken down in Birmingham? Car Recovery Birmingham is open 24 hours a day, every day. Call 07725 943641 now for emergency car recovery help.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: "_UdDIXPQXtQipxQBNbrMyEGtnb5-nNW5K-xzucey_wk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": "https://carrecoverybirmingham.uk/#business",
  name: "Car Recovery Birmingham",
  url: "https://carrecoverybirmingham.uk/",
  telephone: "+447725943641",
  openingHours: "Mo-Su 00:00-24:00",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Birmingham" },
    { "@type": "City", name: "Solihull" },
    { "@type": "City", name: "Sutton Coldfield" },
    { "@type": "City", name: "Edgbaston" },
    { "@type": "City", name: "Erdington" },
    { "@type": "City", name: "Handsworth" },
    { "@type": "City", name: "Smethwick" },
    { "@type": "City", name: "Dudley" },
    { "@type": "City", name: "Walsall" },
    { "@type": "City", name: "Wolverhampton" },
    { "@type": "City", name: "West Bromwich" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <meta name="theme-color" content="#0f172a" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-white pb-16 sm:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Smethwick | Call Now 07725 943641",
  description: "Broken down in Smethwick? Call 07725 943641 now for 24-hour car recovery. Call now and we will arrange your recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/smethwick/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/smethwick/" },
};

const FAQS = [
    { question: "Can you recover my car from near the M5 in Smethwick?", answer: "Yes. The M5 runs past Smethwick at junction 1. Call 07725 943641 and tell us the junction number and which direction you are travelling." },
    { question: "Can you recover my car from Smethwick High Street?", answer: "Yes. Tell us where on the High Street the car is and we will arrange your recovery." },
    { question: "Can you recover my car from near Galton Bridge?", answer: "Yes. Galton Bridge is in Smethwick, over the canal and railway. Tell us where your car is and we will arrange your recovery." },
    { question: "Do you cover Smethwick on weekends?", answer: "Yes. We arrange recovery in Smethwick on Saturdays, Sundays and bank holidays as well as weekdays." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Smethwick", item: "https://carrecoverybirmingham.uk/areas/smethwick/" }
  ],
};

const RELATED = [
    { href: "/areas/dudley/", label: "Car Recovery in Dudley" },
    { href: "/areas/walsall/", label: "Car Recovery in Walsall" },
    { href: "/areas/wolverhampton/", label: "Car Recovery in Wolverhampton" },
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Smethwick" intro="If your car has stopped in Smethwick, call 07725 943641. We arrange car recovery in Smethwick around the clock. Tell us where your car is — the High Street, a side street or by the M5 — and we will sort the recovery." />
      <Section heading="Car recovery around Smethwick">
        <p>Smethwick is a town in Sandwell, just west of Birmingham. The M5 runs past Smethwick at junction 1, and the A457 Dudley Road runs through the town towards Birmingham city centre.</p>
        <p>Galton Bridge crosses the Birmingham Canal and the railway in Smethwick, and Smethwick Galton Bridge station sits beside it. The High Street is the main shopping street in the town.</p>
      </Section>
      <Section heading="If you break down in Smethwick" tone="grey">
        <p>Move off the road if you can and switch on your hazard lights. If you are on the M5, stop in an emergency area if one is available, then leave the car on the left-hand side and stand behind the barrier. Then call 07725 943641 with the junction number and the direction you are travelling in.</p>
        <p>
          Smethwick drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Smethwick" tone="grey">
        <p>Breakdown recovery in Smethwick covers cars that have stopped on the High Street, on the A457 Dudley Road towards Birmingham city centre, or in the side streets around Galton Bridge and the station. If your car is on the M5, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M5 runs past Smethwick at junction 1. Tell us the junction number and the direction you are travelling in.</p>
        <p>If the tank is empty, <Link href="/services/fuel-delivery/" className="font-semibold text-safety-dark hover:underline">fuel delivery</Link> brings enough fuel to get the car to a petrol station; if the battery is flat, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get it going. A car that cannot be driven at all is loaded onto a <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed or towed with a wheel-lift</Link> and taken to your home or your garage. Vans, motorbikes and electric or hybrid vehicles are covered too.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Smethwick" />
      <RelatedLinks heading="More car recovery near Smethwick" links={RELATED} />
      <CallCta heading="Broken down in Smethwick?" text="Call us now for car recovery in Smethwick. We are open 24 hours a day, every day." />
    </>
  );
}

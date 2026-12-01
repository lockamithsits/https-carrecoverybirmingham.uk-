import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in West Bromwich | Call Now 07725 943641",
  description: "Broken down in West Bromwich? Call 07725 943641 now for 24-hour car recovery. Call now to arrange your recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/west-bromwich/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/west-bromwich/" },
};

const FAQS = [
    { question: "Can you recover my car from West Bromwich town centre?", answer: "Yes. Give us the street name or car park when you call and we will arrange your recovery." },
    { question: "Can you recover my car from near the M5 in West Bromwich?", answer: "Yes. The M5 runs past West Bromwich at junction 1. Ring 07725 943641 and tell us which junction you are near and which way you are heading." },
    { question: "Can you recover my car from near The Hawthorns?", answer: "Yes. The Hawthorns is beside the A41 in West Bromwich. Tell us where your car is parked and we will arrange your recovery." },
    { question: "Is recovery in West Bromwich available after midnight?", answer: "Yes. Call 07725 943641 after midnight and we will arrange your recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "West Bromwich", item: "https://carrecoverybirmingham.uk/areas/west-bromwich/" }
  ],
};

const RELATED = [
    { href: "/areas/solihull/", label: "Car Recovery in Solihull" },
    { href: "/areas/sutton-coldfield/", label: "Car Recovery in Sutton Coldfield" },
    { href: "/areas/edgbaston/", label: "Car Recovery in Edgbaston" },
    { href: "/services/scrap-non-runner-collection/", label: "Scrap and Non-Runner Collection" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in West Bromwich" intro="Broken down in West Bromwich? Call 07725 943641. Car recovery in West Bromwich is arranged by phone, day and night, every day. Tell us where your car is — the town centre, a side street or close to the M5 — and we will arrange your recovery. Stay in a safe place while you wait." />
      <Section heading="Car recovery around West Bromwich">
        <p>West Bromwich is a town in Sandwell, north-west of Birmingham. The M5 runs past the town at junction 1, and the A41 runs through West Bromwich towards Birmingham and Wolverhampton.</p>
        <p>The Hawthorns, home of West Bromwich Albion, sits beside the A41 in West Bromwich. The town centre is around the shopping centre and the High Street, and the Midland Metro tram runs through the town.</p>
      </Section>
      <Section heading="If you break down in West Bromwich" tone="grey">
        <p>Get off the road where you can and switch on your hazard lights. If you are on the M5, head for an emergency area where you can, leave the car on the left-hand side, and stand behind the barrier. Then call 07725 943641 and tell us which junction you are near and which way you are heading.</p>
        <p>
          West Bromwich drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in West Bromwich" tone="grey">
        <p>Breakdown recovery in West Bromwich covers cars that have stopped in the town centre, on the High Street, or on the A41 through the town towards Birmingham and Wolverhampton. If your car is on the M5, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M5 runs past West Bromwich at junction 1. Tell us the junction number and the direction you are travelling in.</p>
        <p>If you are locked out of your car near The Hawthorns or in the town centre, <Link href="/services/lockout/" className="font-semibold text-safety-dark hover:underline">lockout help</Link> gets you back in. If the car is a scrap car or a non-runner — a car that will not start, a car with a failed MOT, or a car that has stood for so long it will not start — <Link href="/services/scrap-non-runner-collection/" className="font-semibold text-safety-dark hover:underline">scrap and non-runner collection</Link> takes it away. If the car cannot be driven at all, it goes onto the flatbed for the trip to your home or your garage.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in West Bromwich" />
      <RelatedLinks heading="More car recovery near West Bromwich" links={RELATED} />
      <CallCta heading="Broken down in West Bromwich?" text="Call us now for car recovery in West Bromwich. We are open 24 hours a day, every day." />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Erdington | Call Now 07725 943641",
  description: "Broken down in Erdington? Call 07725 943641 now for 24-hour car recovery. Recovery is arranged by phone, day or night, every day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/erdington/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/erdington/" },
};

const FAQS = [
    { question: "Can you recover my car from Erdington High Street?", answer: "Yes. Tell us where on the High Street your car is and we will arrange your recovery from there." },
    { question: "Can you recover my car from near Spaghetti Junction?", answer: "Yes. Gravelly Hill Interchange is near Erdington, where the M6 meets the A38(M). Call 07725 943641 and tell us where your car is." },
    { question: "Can you recover my car from Fort Shopping Park?", answer: "Yes. Fort Shopping Park is in Erdington, off Fort Parkway. Tell us which part of the car park your car is in." },
    { question: "Is recovery in Erdington available on bank holidays?", answer: "Yes. We are open on bank holidays as well as every other day. Call 07725 943641 whenever you need help." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Erdington", item: "https://carrecoverybirmingham.uk/areas/erdington/" }
  ],
};

const RELATED = [
    { href: "/areas/handsworth/", label: "Car Recovery in Handsworth" },
    { href: "/areas/smethwick/", label: "Car Recovery in Smethwick" },
    { href: "/areas/dudley/", label: "Car Recovery in Dudley" },
    { href: "/services/jump-start/", label: "Jump Start" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Erdington" intro="Broken down in Erdington? Call 07725 943641 and we will arrange your recovery. We are open 24 hours a day, every day. Tell us where the car is — the High Street, a side street or by the M6 — and we will arrange it." />
      <Section heading="Car recovery around Erdington">
        <p>Erdington is a district in the north-east of Birmingham. Erdington High Street is the main shopping street, and the Lichfield Road, the A5127, runs through the district towards Sutton Coldfield.</p>
        <p>The M6 runs close to Erdington at junction 5, and Gravelly Hill Interchange — Spaghetti Junction — is nearby at junction 6, where the M6 meets the A38(M) Aston Expressway. Erdington railway station is on the line between Birmingham New Street and Lichfield.</p>
      </Section>
      <Section heading="If you break down in Erdington" tone="grey">
        <p>Pull off the road where you can and switch on your hazard lights. If you are on the M6, head for an emergency area where you can, put your hazard lights on, and get out on the left. Wait behind the barrier, then ring 07725 943641 and tell us the junction number and the direction you are travelling in.</p>
        <p>
          Erdington drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Erdington" tone="grey">
        <p>Breakdown recovery in Erdington covers cars that have stopped on the High Street, on the Lichfield Road, the A5127, or in the car parks at Fort Shopping Park. If your car is on the M6, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M6 runs close to Erdington at junction 5, and Gravelly Hill Interchange, Spaghetti Junction, is nearby at junction 6, where the M6 meets the A38(M) Aston Expressway. Tell us the junction number and the direction you are travelling in.</p>
        <p>If the battery is flat, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get the car going again; if the car will not start at all, it is loaded onto a <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed or towed with a wheel-lift</Link>. Vans, motorbikes and electric or hybrid vehicles are covered too, and the car is taken to your home or your garage — or to the garage of your choice.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Erdington" />
      <RelatedLinks heading="More car recovery near Erdington" links={RELATED} />
      <CallCta heading="Broken down in Erdington?" text="Call us now for car recovery in Erdington. We are open 24 hours a day, every day." />
    </>
  );
}

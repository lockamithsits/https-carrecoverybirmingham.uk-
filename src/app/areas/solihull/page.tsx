import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Solihull | Call Now 07725 943641",
  description: "Broken down in Solihull? Call 07725 943641 now for 24-hour car recovery. One call arranges your recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/solihull/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/solihull/" },
};

const FAQS = [
    { question: "Can you recover my car from near Birmingham Airport?", answer: "Yes. Birmingham Airport is in the borough of Solihull, near junction 6 of the M42. Call 07725 943641 and tell us where your car is." },
    { question: "Can you recover my car from the NEC?", answer: "Yes. The National Exhibition Centre is near junction 6 of the M42 in Solihull. Call us and tell us which car park your car is in." },
    { question: "Do you cover Solihull town centre?", answer: "Yes. Give us the street or car park when you call and we will arrange your recovery from there." },
    { question: "Can you recover my car from Solihull late at night?", answer: "Yes. The phone is answered through the night. Ring 07725 943641 whenever your car stops in Solihull." },
    { question: "Can you recover my car in Solihull?", answer: "Yes. Tell us where in Solihull your car is — the town centre, a side street or near the M42 — and we will arrange your recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Solihull", item: "https://carrecoverybirmingham.uk/areas/solihull/" }
  ],
};

const RELATED = [
    { href: "/areas/sutton-coldfield/", label: "Car Recovery in Sutton Coldfield" },
    { href: "/areas/edgbaston/", label: "Car Recovery in Edgbaston" },
    { href: "/areas/erdington/", label: "Car Recovery in Erdington" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Solihull" intro="Broken down in Solihull? Call 07725 943641. We arrange car recovery in Solihull around the clock. Tell us where your car is — the town centre, a side street or near the M42 — and we will arrange your recovery. Stay somewhere safe while you wait." />
      <Section heading="Car recovery around Solihull">
        <p>Solihull sits south-east of Birmingham, and the M42 runs past the town at junctions 4, 5 and 6. Birmingham Airport and the National Exhibition Centre are in the borough of Solihull, near Bickenhill, just off junction 6 of the M42.</p>
        <p>In the town itself, the A41 Warwick Road and the A34 Stratford Road are the main routes, and Touchwood is the shopping centre in the middle of Solihull. Solihull railway station is on the line between Birmingham and London Marylebone.</p>
      </Section>
      <Section heading="If you break down in Solihull" tone="grey">
        <p>Get off the road if you can and put your hazard lights on. If you are on the M42, pull into an emergency area if one is open to you, then leave the car from the left-hand side and stand behind the barrier. Then call 07725 943641 and give us the junction number and your direction of travel.</p>
        <p>
          Solihull drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Solihull" tone="grey">
        <p>Breakdown recovery in Solihull covers cars that have stopped on the A41 Warwick Road, the A34 Stratford Road, or in the town centre — and cars that will not start in a car park at Touchwood or at the railway station. If the car is on the M42, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies: tell us the junction number — 4, 5 or 6 — and the direction you are travelling in.</p>
        <p>A <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">recovery truck</Link> can be sent to Birmingham Airport or the National Exhibition Centre — tell us which car park your car is in, near junction 6 of the M42. Vans, motorbikes and electric or hybrid vehicles are covered too. If the battery is flat, a jump start may get the car going; if the tank is empty, fuel delivery brings enough fuel to reach a petrol station; if the car cannot be driven at all, it is loaded onto a flatbed and taken to your home or your garage.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Solihull" />
      <RelatedLinks heading="More car recovery near Solihull" links={RELATED} />
      <CallCta heading="Broken down in Solihull?" text="Call us now for car recovery in Solihull. We are open 24 hours a day, every day." />
    </>
  );
}

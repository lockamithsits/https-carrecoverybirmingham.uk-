import type { Metadata } from "next";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Edgbaston | Call Now 07725 943641",
  description: "Broken down in Edgbaston? Call 07725 943641 now for 24-hour car recovery. One call arranges your recovery, day or night, every day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/edgbaston/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/edgbaston/" },
};

const FAQS = [
    { question: "Can you recover my car from near the cricket ground?", answer: "Yes. Edgbaston Cricket Ground is on Edgbaston Road. Call 07725 943641 and tell us where your car is parked." },
    { question: "Can you recover my car from the University of Birmingham?", answer: "Yes. The university campus is in Edgbaston. Tell us which car park or road your car is on and we will arrange your recovery." },
    { question: "Can you recover my car from near the Queen Elizabeth Hospital?", answer: "Yes. Tell us where your car is parked near the hospital and we will arrange your recovery from there." },
    { question: "Can I call you at 3am from Edgbaston?", answer: "Yes. Call 07725 943641 at any hour. The phone is answered day and night." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Edgbaston", item: "https://carrecoverybirmingham.uk/areas/edgbaston/" }
  ],
};

const RELATED = [
    { href: "/areas/erdington/", label: "Car Recovery in Erdington" },
    { href: "/areas/handsworth/", label: "Car Recovery in Handsworth" },
    { href: "/areas/smethwick/", label: "Car Recovery in Smethwick" },
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Edgbaston" intro="If your car has stopped in Edgbaston, call 07725 943641. Recovery is arranged by phone, day and night, every day of the week. Tell us where in Edgbaston your car is — near the cricket ground, the university or the hospital — and we will arrange it." />
      <Section heading="Car recovery around Edgbaston">
        <p>Edgbaston is a district south-west of Birmingham city centre. Edgbaston Cricket Ground is on Edgbaston Road, and the University of Birmingham has its main campus in Edgbaston, off the Bristol Road.</p>
        <p>The Bristol Road, the A38, runs through Edgbaston towards the city centre. The Queen Elizabeth Hospital is in Edgbaston, and the Birmingham Botanical Gardens are on Westbourne Road.</p>
      </Section>
      <Section heading="If you break down in Edgbaston" tone="grey">
        <p>Move off the road if you can and switch on your hazard lights. If you are on the Bristol Road, turn into a side street or a car park so the car can be reached safely. Then call 07725 943641 and tell us where your car is in Edgbaston.</p>
        <p>
          Edgbaston drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Edgbaston" />
      <RelatedLinks heading="More car recovery near Birmingham" links={RELATED} />
      <CallCta heading="Broken down in Edgbaston?" text="Call us now for car recovery in Edgbaston. We are open 24 hours a day, every day." />
    </>
  );
}

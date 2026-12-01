import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Handsworth | Call Now 07725 943641",
  description: "Broken down in Handsworth? Call 07725 943641 now for 24-hour car recovery. One call arranges your recovery, night or day, every day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/handsworth/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/handsworth/" },
};

const FAQS = [
    { question: "Can you recover my car from Soho Road?", answer: "Yes. Soho Road is the main road through Handsworth. Tell us where on Soho Road your car is and we will arrange your recovery." },
    { question: "Can you recover my car from Handsworth Park?", answer: "Yes. Tell us which road or car park near Handsworth Park your car is on and we will arrange your recovery from there." },
    { question: "Do you cover the roads near Perry Barr?", answer: "Yes. Perry Barr sits just north of Handsworth. Call 07725 943641 and tell us where your car is." },
    { question: "Can you help in Handsworth late at night?", answer: "Yes. Recovery in Handsworth is arranged by phone at any hour. Ring 07725 943641." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Handsworth", item: "https://carrecoverybirmingham.uk/areas/handsworth/" }
  ],
};

const RELATED = [
    { href: "/areas/smethwick/", label: "Car Recovery in Smethwick" },
    { href: "/areas/dudley/", label: "Car Recovery in Dudley" },
    { href: "/areas/walsall/", label: "Car Recovery in Walsall" },
    { href: "/services/tyre-change/", label: "Tyre Change" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Handsworth" intro="Car trouble in Handsworth? Call 07725 943641. The phone is answered 24 hours a day, every day. Tell us where your car is — Soho Road, a side street or near the park — and we will arrange your recovery. Wait somewhere safe until help arrives." />
      <Section heading="Car recovery around Handsworth">
        <p>Handsworth is a district in the north-west of Birmingham. Soho Road is the main road through Handsworth, running from the city centre towards West Bromwich, and the A41 follows Soho Road.</p>
        <p>Handsworth Park is in the middle of the district, and the Soho Loop of the Birmingham Canal runs nearby. Perry Barr, with the A34 running through it, sits just to the north of Handsworth.</p>
      </Section>
      <Section heading="If you break down in Handsworth" tone="grey">
        <p>Move off the road if you can and switch on your hazard lights. Soho Road is busy, so turn into a side street or a car park where the car can be reached safely. Then call 07725 943641 and tell us where your car is in Handsworth.</p>
        <p>
          Handsworth drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Handsworth" tone="grey">
        <p>Breakdown recovery in Handsworth covers cars that have stopped on Soho Road, the A41, or in the side streets and car parks around Handsworth Park and Perry Barr. Soho Road is busy, so if your car stops there, turn into a side street or a car park where the car can be reached safely, then call us and tell us where you are.</p>
        <p>If a tyre is flat, a <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">tyre change</Link> swaps it for the spare; if the battery is flat, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get the car going. If you are locked out of your car, <Link href="/services/lockout/" className="font-semibold text-safety-dark hover:underline">lockout help</Link> gets you back in. A car that cannot be driven at all is loaded onto a flatbed and taken to your home or your garage. Cars, vans, motorbikes and electric or hybrid vehicles are all covered in Handsworth.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Handsworth" />
      <RelatedLinks heading="More car recovery near Handsworth" links={RELATED} />
      <CallCta heading="Broken down in Handsworth?" text="Call us now for car recovery in Handsworth. We are open 24 hours a day, every day." />
    </>
  );
}

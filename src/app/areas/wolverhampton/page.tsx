import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Wolverhampton | Call Now 07725 943641",
  description: "Broken down in Wolverhampton? Call 07725 943641 now for 24-hour car recovery. One call arranges recovery by phone, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/wolverhampton/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/wolverhampton/" },
};

const FAQS = [
    { question: "Can you recover my car from Wolverhampton city centre?", answer: "Yes. Tell us the street or car park your car is in and we will arrange your recovery from there." },
    { question: "Can you recover my car from near the M6 in Wolverhampton?", answer: "Yes. The M6 runs past Wolverhampton at junctions 10, 10a and 11. Give us a ring on 07725 943641 with the junction number and your direction of travel." },
    { question: "Can you recover my car from near Molineux Stadium?", answer: "Yes. Molineux Stadium is just north of the city centre. Tell us where your car is parked and we will arrange your recovery." },
    { question: "Do you work in Wolverhampton overnight?", answer: "Yes. Recovery in Wolverhampton is arranged by phone through the night. Ring 07725 943641." },
    { question: "Can you send a recovery truck to Wolverhampton?", answer: "Yes. If your car needs a flatbed or wheel-lift tow in Wolverhampton, call 07725 943641 and tell us where the car is. We will arrange the truck from there." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Wolverhampton", item: "https://carrecoverybirmingham.uk/areas/wolverhampton/" }
  ],
};

const RELATED = [
    { href: "/areas/west-bromwich/", label: "Car Recovery in West Bromwich" },
    { href: "/areas/solihull/", label: "Car Recovery in Solihull" },
    { href: "/areas/sutton-coldfield/", label: "Car Recovery in Sutton Coldfield" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Wolverhampton" intro="If your car has stopped in Wolverhampton, call 07725 943641. Recovery in Wolverhampton is arranged by phone, day and night, every day. Tell us where in Wolverhampton your car is — the city centre, a side street or near the M6 — and we will arrange it." />
      <Section heading="Car recovery around Wolverhampton">
        <p>Wolverhampton is a city north-west of Birmingham. The M6 runs past the city at junctions 10, 10a and 11, and the M54 starts near Wolverhampton at junction 10a, running west towards Telford and Shrewsbury.</p>
        <p>The A41 and the A449 run through Wolverhampton, and Molineux Stadium, home of Wolverhampton Wanderers, sits just north of the city centre. Wolverhampton railway station is on the line between Birmingham New Street and Shrewsbury.</p>
      </Section>
      <Section heading="If you break down in Wolverhampton" tone="grey">
        <p>Move your car off the road if you can and put your hazard lights on. If you are on the M6 or the M54, stop in an emergency area where one is open, get out on the left, and stand behind the barrier. Then ring 07725 943641 with the junction number and your direction of travel.</p>
        <p>
          Wolverhampton drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Wolverhampton" tone="grey">
        <p>Breakdown recovery in Wolverhampton covers cars that have stopped in the city centre, on the A41 or the A449 through the city, or in the side streets around Molineux Stadium and the railway station. If your car is on the M6, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M6 runs past Wolverhampton at junctions 10, 10a and 11, and the M54 starts near the city at junction 10a. Tell us the motorway, the junction number and the direction you are travelling in.</p>
        <p>A <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">recovery truck</Link> can be sent to any street or car park in the city — tell us where the car is and whether it can roll. If the car needs to be moved but cannot be driven, <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">vehicle transport</Link> moves it to a garage or your home. Vans, motorbikes and electric or hybrid vehicles are covered too.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Wolverhampton" />
      <RelatedLinks heading="More car recovery near Wolverhampton" links={RELATED} />
      <CallCta heading="Broken down in Wolverhampton?" text="Call us now for car recovery in Wolverhampton. We are open 24 hours a day, every day." />
    </>
  );
}

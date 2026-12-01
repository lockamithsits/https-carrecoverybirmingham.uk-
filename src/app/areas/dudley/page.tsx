import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Dudley | Call Now 07725 943641",
  description: "Broken down in Dudley? Call 07725 943641 now for 24-hour car recovery. Recovery is arranged by phone, night or day, any day of the year. Call now.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/dudley/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/dudley/" },
};

const FAQS = [
    { question: "Can you recover my car from Dudley town centre?", answer: "Yes. Tell us the street or car park and we will arrange to recover your car from there." },
    { question: "Can you recover my car from near Dudley Castle?", answer: "Yes. Dudley Castle is on the hill above the town centre. Call 07725 943641 and tell us where your car is parked." },
    { question: "Can you recover my car from near the M5 in Dudley?", answer: "Yes. The M5 is near Dudley at junction 2. Ring 07725 943641 with the junction number and the direction you are travelling." },
    { question: "Can I call for recovery in Dudley at night?", answer: "Yes. The phone is answered at night as well as during the day. Call 07725 943641." },
    { question: "Do you offer breakdown recovery in Dudley?", answer: "Yes. Breakdown recovery in Dudley is arranged by phone, 24 hours a day, every day. Call 07725 943641 and tell us where your car is." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Dudley", item: "https://carrecoverybirmingham.uk/areas/dudley/" }
  ],
};

const RELATED = [
    { href: "/areas/walsall/", label: "Car Recovery in Walsall" },
    { href: "/areas/wolverhampton/", label: "Car Recovery in Wolverhampton" },
    { href: "/areas/west-bromwich/", label: "Car Recovery in West Bromwich" },
    { href: "/services/lockout/", label: "Vehicle Lockout" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Dudley" intro="Broken down in Dudley? Ring 07725 943641. Recovery in Dudley is arranged by phone 24 hours a day, every day. Tell us where your car is — the town centre, a side street or by the M5 — and we will arrange your recovery. Wait somewhere safe." />
      <Section heading="Car recovery around Dudley">
        <p>Dudley is a town in the Black Country, west of Birmingham. Dudley Castle stands on the hill above the town centre, and Dudley Zoo sits in the castle grounds.</p>
        <p>The A461 runs through Dudley, and the M5 is nearby at junction 2. Dudley Port station is on the line between Birmingham New Street and Wolverhampton, just outside the town.</p>
      </Section>
      <Section heading="If you break down in Dudley" tone="grey">
        <p>Get your car off the road if you can and put the hazard lights on. If you are on the M5, pull into an emergency area where there is one, get out on the left, and stand behind the barrier. Then ring 07725 943641 and tell us the junction number and which way you are heading.</p>
        <p>
          Dudley drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Dudley" tone="grey">
        <p>Breakdown recovery in Dudley covers cars that have stopped in the town centre, on the A461 through the town, or in the side streets around Dudley Castle and the zoo. If your car is on the M5, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M5 is near Dudley at junction 2. Tell us the junction number and the direction you are travelling in.</p>
        <p><Link href="/van-recovery-birmingham/" className="font-semibold text-safety-dark hover:underline">Vans</Link> are recovered in Dudley the same way as cars, and so are motorbikes and electric or hybrid vehicles. A dead battery can often be fixed where the car stands, with a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link>; a puncture can be fixed with a <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">tyre change</Link> if the car has a spare wheel. Anything worse — a car that will not start, a car with damaged wheels, a car that has been in an accident — goes onto the flatbed for the trip to your home or your garage.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Dudley" />
      <RelatedLinks heading="More car recovery near Dudley" links={RELATED} />
      <CallCta heading="Broken down in Dudley?" text="Call us now for car recovery in Dudley. We are open 24 hours a day, every day." />
    </>
  );
}

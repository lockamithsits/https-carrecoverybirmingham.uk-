import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery Sutton Coldfield | Call 07725 943641",
  description: "Broken down in Sutton Coldfield? Call 07725 943641 now for 24-hour car recovery. Recovery is arranged by phone, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/sutton-coldfield/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/sutton-coldfield/" },
};

const FAQS = [
    { question: "Can you recover my car from Sutton Park?", answer: "Yes. Tell us which car park or road in Sutton Park your car is on, and we will arrange your recovery from there." },
    { question: "Do you cover Four Oaks?", answer: "Yes. Four Oaks is part of Sutton Coldfield. Tell us the street your car is on and we will arrange your recovery." },
    { question: "My car is parked in Sutton Coldfield town centre. Can you help?", answer: "Yes. Tell us the street or the car park and we will arrange it." },
    { question: "Do you work in Sutton Coldfield on Sundays?", answer: "Yes. We arrange recovery every day of the week, including Sundays and bank holidays." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Sutton Coldfield", item: "https://carrecoverybirmingham.uk/areas/sutton-coldfield/" }
  ],
};

const RELATED = [
    { href: "/areas/edgbaston/", label: "Car Recovery in Edgbaston" },
    { href: "/areas/erdington/", label: "Car Recovery in Erdington" },
    { href: "/areas/handsworth/", label: "Car Recovery in Handsworth" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Sutton Coldfield" intro="Car trouble in Sutton Coldfield? Ring 07725 943641 and we will arrange your recovery. The phone is answered 24 hours a day, every day. Tell us where your car is — the town centre, Four Oaks or near Sutton Park — and we will sort the recovery from there." />
      <Section heading="Car recovery around Sutton Coldfield">
        <p>Sutton Coldfield is a town in the north of Birmingham. Sutton Park sits in the middle of the town and is one of the largest urban parks in Europe, with roads and car parks running through it.</p>
        <p>The A5127 Lichfield Road runs through Sutton Coldfield, and the A453 runs towards the M42. Sutton Coldfield railway station is on the line between Birmingham New Street and Lichfield. The M6 Toll runs nearby, to the east of the town.</p>
      </Section>
      <Section heading="If you break down in Sutton Coldfield" tone="grey">
        <p>Pull off the road where you can and put your hazard lights on. If you are in Sutton Park, tell us which car park or road your car is on when you call. Then ring 07725 943641 and tell us where your car is in Sutton Coldfield.</p>
        <p>
          Sutton Coldfield drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Car recovery services in Sutton Coldfield" tone="grey">
        <p>Breakdown recovery in Sutton Coldfield covers cars that have stopped in the town centre, in Four Oaks, or on the A5127 Lichfield Road and the A453 towards the M42. If your car is in Sutton Park, tell us which car park or road it is on — the park has roads and car parks running through it, and the driver needs to know exactly where to find the car.</p>
        <p>If the car will not start, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get it going again; a flat tyre can be swapped for the spare with a <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">tyre change</Link>, if the car carries one. When the car cannot be driven at all — it will not start, the wheels are damaged, or it has been in an accident — it goes onto a <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed or a wheel-lift tow</Link> and is taken to your home or your garage. Motorbikes and 4x4s are recovered too — see <Link href="/motorcycle-and-4x4-recovery/" className="font-semibold text-safety-dark hover:underline">motorcycle and 4x4 recovery</Link>.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Sutton Coldfield" />
      <RelatedLinks heading="More car recovery near Sutton Coldfield" links={RELATED} />
      <CallCta heading="Broken down in Sutton Coldfield?" text="Call us now for car recovery in Sutton Coldfield. We are open 24 hours a day, every day." />
    </>
  );
}

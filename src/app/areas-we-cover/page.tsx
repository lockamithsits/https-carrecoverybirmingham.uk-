import type { Metadata } from "next";
import { PageHero, Section, FaqSection, RelatedLinks, CallCta } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Areas We Cover for Car Recovery | Call 07725 943641",
  description: "Car recovery across Birmingham and nearby towns. Call 07725 943641 now — open 24 hours a day, every day, for recovery help in your area. Call now.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas-we-cover/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas-we-cover/" },
};

const FAQS = [
    { question: "Do you arrange car recovery near me in Birmingham?", answer: "Yes. Tell us where your car is — Birmingham or one of the towns around it — and call 07725 943641. We arrange recovery by phone, 24 hours a day." },
    { question: "Which areas do you cover for car recovery near me?", answer: "Birmingham, Solihull, Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and West Bromwich." },
    { question: "Can you send a recovery truck to my area?", answer: "Yes. If your car needs a flatbed or wheel-lift tow, call 07725 943641 and tell us where the car is. We will arrange the truck from there." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" }
  ],
};

const RELATED = [
    { href: "/areas/solihull/", label: "Solihull" },
    { href: "/areas/sutton-coldfield/", label: "Sutton Coldfield" },
    { href: "/areas/edgbaston/", label: "Edgbaston" },
    { href: "/areas/erdington/", label: "Erdington" },
    { href: "/areas/handsworth/", label: "Handsworth" },
    { href: "/areas/smethwick/", label: "Smethwick" },
    { href: "/areas/dudley/", label: "Dudley" },
    { href: "/areas/walsall/", label: "Walsall" },
    { href: "/areas/wolverhampton/", label: "Wolverhampton" },
    { href: "/areas/west-bromwich/", label: "West Bromwich" },
    { href: "/services/", label: "Car recovery services in Birmingham" },
    { href: "/breakdown-safety-guide/", label: "What to do if your car breaks down" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Areas We Cover for Car Recovery" intro="We arrange car recovery in Birmingham and the towns around it, by phone, 24 hours a day. Pick your area below, or call 07725 943641 and tell us where your car is — we will arrange your recovery from there." />
      <Section heading="Where we arrange recovery">
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Birmingham, our home city</h3>
        <p className="mt-2">Our home city. Recovery is arranged across Birmingham, from the city centre to the outer districts, 24 hours a day.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Towns around Birmingham</h3>
        <p className="mt-2">We also arrange recovery in Solihull, Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and West Bromwich.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">On the motorway</h3>
        <p className="mt-2">If you have broken down on the M6, the M5, the M42 or the M54 near Birmingham, call us and tell us the junction number and which direction you are travelling. <a href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">Motorway recovery</a> covers all four motorways around the city.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">What help is available in your area</h3>
        <p className="mt-2">The same services are available in every area we cover: <a href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</a> for a car that has stopped, <a href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed and wheel-lift towing</a> for a car that cannot be driven, <a href="/services/accident-recovery/" className="font-semibold text-safety-dark hover:underline">accident recovery</a> after a collision, and roadside help for a flat battery, a puncture, an empty tank or locked doors. Vans, motorbikes, 4x4s and electric or hybrid vehicles are covered too. Pick your area below to read what recovery looks like there — the roads, the junctions and the landmarks around it.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery near you" />
      <RelatedLinks heading="All areas" links={RELATED} />
      <CallCta heading="Broken down in your area?" text="Call us now. We are open 24 hours a day, every day, for recovery help in your area." />
    </>
  );
}

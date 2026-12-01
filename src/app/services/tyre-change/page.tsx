import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Puncture & Tyre Change Birmingham | Call 07725 943641",
  description: "Puncture in Birmingham? Call 07725 943641 now for a 24-hour tyre change. One call arranges help, day or night, any day of the year, at any hour of the day.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/tyre-change/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/tyre-change/" },
};

const FAQS = [
    { question: "Can you change a tyre if I have no spare wheel?", answer: "If your car has no spare wheel, a tyre change is not possible. Call us and we will arrange recovery for your car instead." },
    { question: "My tyre is flat but the wheel looks fine. Can you help?", answer: "Yes. A flat tyre can usually be swapped for your spare. Tell us what you can see when you call." },
    { question: "Can you change a tyre on a motorway?", answer: "If you are on a motorway, get to a safe place first and call 999 if you are in danger. Then call 07725 943641 and we will arrange help." },
    { question: "Do you change tyres on Sundays?", answer: "Yes. We are open every day of the week, including Sundays and bank holidays. Call 07725 943641 whenever you need help." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Tyre Change", item: "https://carrecoverybirmingham.uk/services/tyre-change/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Tyre Change",
  serviceType: "Tyre Change",
  url: "https://carrecoverybirmingham.uk/services/tyre-change/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and describe the tyre", "Ring 07725 943641, tell us where your car is in Birmingham and whether you have a spare wheel."],
    ["We arrange the tyre change", "We confirm the plan with you on the phone and arrange for someone to come to your car."],
    ["The tyre is changed", "The damaged tyre is swapped for your spare. If the wheel is damaged or there is no spare, we arrange recovery instead."],
];

const RELATED = [
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/services/lockout/", label: "Vehicle Lockout" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/areas-we-cover/", label: "Car recovery in your area" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Tyre Change in Birmingham" intro="If your car has a puncture or a damaged tyre in Birmingham, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. A tyre change swaps the damaged tyre for your spare so the car can be driven again. Tell us where your car is and we will arrange help for you." />
      <Section heading="What a tyre change covers">
        <p>A tyre change is for a car with a flat or damaged tyre that cannot be driven on. The damaged wheel is taken off and your spare wheel is fitted in its place. That gets the car moving again without a tow.</p>
        <p>Not every car carries a spare wheel, and some spares are only for short, slow driving. Tell us whether your car has a spare when you call. If there is no spare, or the wheel itself is damaged, we will arrange recovery instead.</p>
      </Section>
      <Steps heading="How a tyre change works" steps={STEPS} />
      <Section heading="Vehicles we change tyres on" tone="grey">
        <p>We change tyres on cars, vans and motorbikes, including electric and hybrid models. Tell us the tyre size if you know it, and where the spare is kept.</p>
        <p>
          If your vehicle needs tyre change in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="Punctures and damaged tyres" tone="grey">
        <p>A puncture can come from a nail or a screw in the road, a kerb that catches the sidewall, or a tyre that has worn down over time. A slow puncture lets the air out over days, so the tyre looks low in the morning; a sudden puncture leaves the car sitting on the rim. Either way, do not drive on a flat tyre — it damages the wheel and makes the car hard to steer.</p>
        <p>Some cars carry a full-size spare wheel, some carry a space-saver spare that is only for short, slow driving to the nearest garage, and some carry no spare at all — only a repair kit or nothing. Tell us whether your car has a spare when you call, and where it is kept. If the wheel itself is damaged, or there is no spare, a tyre change is not possible and we arrange <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> instead. If you are on a motorway, get to a safe place first — see <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> — and call 999 if you are in danger.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about tyre change" />
      <RelatedLinks heading="Related to tyre change" links={RELATED} />
      <CallCta heading="Need tyre change now?" text="Call us now for tyre change in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}

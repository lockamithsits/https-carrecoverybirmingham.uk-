import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Tow Service in Birmingham | Call 07725 943641",
  description: "Need a tow service or recovery truck in Birmingham? Call 07725 943641 now. We are open 24 hours a day, every day, for flatbed and wheel-lift towing.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/flatbed-wheel-lift-towing/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/flatbed-wheel-lift-towing/" },
};

const FAQS = [
    { question: "What is the difference between flatbed and wheel-lift towing?", answer: "A flatbed carries the whole car on the truck. A wheel-lift tow raises one end of the car and rolls it on the other two wheels." },
    { question: "Can you tow a car that will not start?", answer: "Yes. A car that will not start can be loaded onto a flatbed. Tell us the car will not start when you call." },
    { question: "Can you tow an electric car?", answer: "Yes. Electric and hybrid vehicles can be towed. Tell us it is electric or hybrid when you call so the right method is used." },
    { question: "Where will my car be towed to?", answer: "To the place you agree with us on the phone — a garage, your home, or another address in Birmingham." },
    { question: "What is a tow service?", answer: "A tow service moves a car that cannot be driven, using a flatbed truck or a wheel-lift. The car is loaded and taken to the place you agree with us on the phone." },
    { question: "Can you send a recovery truck to me in Birmingham?", answer: "Yes. Call 07725 943641 and tell us where your car is in Birmingham. We will arrange a flatbed or wheel-lift truck from there." },
    { question: "Do you offer a towing service in Birmingham?", answer: "Yes. Flatbed and wheel-lift towing are arranged by phone in Birmingham, 24 hours a day, every day. Call 07725 943641." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Flatbed and Wheel-Lift Towing", item: "https://carrecoverybirmingham.uk/services/flatbed-wheel-lift-towing/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Flatbed and Wheel-Lift Towing",
  serviceType: "Flatbed and Wheel-Lift Towing",
  url: "https://carrecoverybirmingham.uk/services/flatbed-wheel-lift-towing/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and describe the car", "Ring 07725 943641 and tell us where your car is, what type of car it is, and whether its wheels will still turn."],
    ["We choose the towing method", "We decide between a flatbed and a wheel-lift tow for your car, then confirm it with you on the phone."],
    ["Your car is towed away", "Your car is loaded and towed to the place you agreed with us. Stay clear of the road while the truck is working."],
];

const RELATED = [
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
    { href: "/services/jump-start/", label: "Jump Start" },
    { href: "/services/tyre-change/", label: "Tyre Change" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Flatbed and Wheel-Lift Towing in Birmingham" intro="When your car needs to be towed in Birmingham, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Flatbed towing carries your car fully off the road, and wheel-lift towing lifts the front or rear wheels. Tell us where your car is and we will arrange the tow." />
      <Section heading="Flatbed towing and wheel-lift towing">
        <p>A flatbed carries the whole car on the back of the truck, so none of its wheels touch the road. That suits cars that cannot be driven at all, cars with damaged wheels, and cars that need to be moved without being rolled.</p>
        <p>Wheel-lift towing raises one end of the car and lets the other end roll behind the truck. It suits cars that can still roll on two wheels. When you call, tell us what happened to the car and we will arrange the towing method that fits it.</p>
      </Section>
      <Steps heading="How towing works" steps={STEPS} />
      <Section heading="Vehicles we tow" tone="grey">
        <p>A flatbed carries the whole vehicle, so it suits cars, <Link href="/van-recovery-birmingham/" className="font-semibold text-safety-dark hover:underline">vans</Link> and motorbikes, including electric and hybrid models. Tell us what vehicle you have when you call.</p>
        <p>
          If your vehicle needs flatbed and wheel-lift towing in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="Flatbed or wheel-lift: which one your car needs" tone="grey">
        <p>A flatbed is the right choice when the car cannot be driven at all — a car that will not start, a car with damaged wheels, a car that has been in an accident, or a <Link href="/services/scrap-non-runner-collection/" className="font-semibold text-safety-dark hover:underline">non-runner</Link> that needs to be collected. The whole vehicle sits on the back of the truck, so nothing about the car touches the road. Electric and hybrid vehicles are usually carried on a flatbed too, and so are <Link href="/motorcycle-and-4x4-recovery/" className="font-semibold text-safety-dark hover:underline">motorbikes</Link>, which are loaded upright.</p>
        <p>A wheel-lift suits a car that can still roll on two wheels — for example, a car with a fault that stops the engine but leaves the wheels free. When you call, tell us what happened to the car, whether it can roll, and whether the wheels and the steering still work. That tells us which towing method fits it. If the car needs to be moved but cannot be driven to its destination, <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">vehicle transport</Link> covers the same kind of move for a car with no MOT, a car that has just been bought, or a project car that is not on the road yet.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about flatbed and wheel-lift towing" />
      <RelatedLinks heading="Related to flatbed and wheel-lift towing" links={RELATED} />
      <CallCta heading="Need flatbed and wheel-lift towing now?" text="Call us now for flatbed and wheel-lift towing in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}

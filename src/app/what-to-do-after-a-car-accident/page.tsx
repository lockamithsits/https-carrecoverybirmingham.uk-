import type { Metadata } from "next";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "What to Do After a Car Accident | Call 07725 943641",
  description: "Had an accident in Birmingham? Read what to do first, what details to exchange, then call 07725 943641 for 24-hour accident recovery help, day or night.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/what-to-do-after-a-car-accident/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/what-to-do-after-a-car-accident/" },
};

const FAQS = [
    { question: "Should I call 999 after an accident?", answer: "Call 999 if anyone is hurt, if the road is blocked, or if you feel unsafe. For a minor accident with no injuries, exchange details and call 07725 943641 for recovery." },
    { question: "What details should I exchange after an accident?", answer: "Your name and address, the vehicle registration, and your insurance details. Note the time, the place and the road conditions too." },
    { question: "What if the other driver leaves without giving details?", answer: "Note the registration number and the make, model and colour of the other car. Report it to the police within 24 hours and call us to arrange recovery." },
    { question: "Will my insurance pay for accident recovery?", answer: "Some policies include recovery, and some do not. Check your policy or ask your insurer. Either way, call 07725 943641 and we will arrange the recovery by phone." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "What to Do After a Car Accident", item: "https://carrecoverybirmingham.uk/what-to-do-after-a-car-accident/" }
  ],
};

const RELATED = [
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/breakdown-safety-guide/", label: "Breakdown Safety Guide" },
    { href: "/how-to-prepare-for-safe-recovery/", label: "How to Prepare for Safe Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="What to Do After a Car Accident" intro="If you have had an accident, the first job is to look after the people involved. This guide explains what to do at the scene, what details to exchange, and when to call Car Recovery Birmingham on 07725 943641 for accident recovery. We are open 24 hours a day, every day." />
      <Section heading="First, make the scene safe">
        <p>Stop your car and switch on the hazard lights. Check whether anyone is hurt, and call 999 if they are, if the road is blocked, or if you feel unsafe. Do not move a person who is hurt unless they are in danger where they are.</p>
        <p>If the cars can still be driven and it is safe to move them, move them off the road, into a side street or a car park. On a motorway, get out on the left-hand side and stand behind the barrier. Do not stand in the carriageway to inspect the damage.</p>
      </Section>
      <Section heading="Exchange details and record the scene" tone="grey">
        <p>Exchange your name and address, the vehicle registration, and your insurance details with the other driver. Note the time, the place, the weather and the road conditions. Take photos of the damage to each car and of the positions of the cars, if it is safe to do so.</p>
        <p>Note the names of any witnesses and how to reach them. If the other driver leaves without exchanging details, or if anyone is hurt, report the accident to the police within 24 hours. Keep any paperwork from the scene, including the reference number the police give you.</p>
        <p>
          The rules for what to do after an incident are set out in 
          <a
            href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287"
            target="_blank"
            rel="noopener"
            className="font-semibold text-safety-dark hover:underline"
          >
            the Highway Code on breakdowns and incidents (rules 274 to 287)
          </a>
          .
        </p>
      </Section>
      <Section heading="Getting your car recovered">
        <p>If your car cannot be driven, call 07725 943641. Tell us where the car is, what damage you can see, and whether the wheels and the steering still work. That tells us how the car needs to be loaded.</p>
        <p>We will arrange the recovery by phone and take the car to your home or your garage. Take your belongings with you before the car is loaded, and keep your phone with you so we can reach you.</p>
      </Section>
      <Section heading="When the car cannot be moved" tone="grey">
        <p>If the car cannot be driven — a wheel is broken, the steering does not work, or fluid is leaking onto the road — do not try to move it. Tell us what damage you can see when you call, and whether the wheels still turn. A car that cannot roll is loaded onto a flatbed; a car that can still roll may be towed with a wheel-lift. Take your belongings with you before the car is loaded, and keep your phone with you so we can reach you.</p>
        <p>Your car and your insurance: some policies include recovery, and some do not. Check your policy or ask your insurer — either way, call 07725 943641 and we will arrange the recovery by phone. If the other driver leaves without exchanging details, note the registration number and the make, model and colour of the other car, and report the accident to the police within 24 hours. Keep any paperwork from the scene, including the reference number the police give you.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about what to do after an accident" />
      <RelatedLinks heading="More help after an accident" links={RELATED} />
      <CallCta heading="Need your car recovered after an accident?" text="Ring 07725 943641 and we will arrange the recovery. We are open 24 hours a day, every day." />
    </>
  );
}

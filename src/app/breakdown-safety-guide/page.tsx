import type { Metadata } from "next";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "What to Do If Your Car Breaks Down | Call 07725 943641",
  description: "Car broken down? Read what to do on a motorway and in the city, then call 07725 943641 now for 24-hour recovery help, day or night. Call now.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/breakdown-safety-guide/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/breakdown-safety-guide/" },
};

const FAQS = [
    { question: "Should I stay in the car after a breakdown?", answer: "On a motorway, get out on the left-hand side and stand behind the barrier. In a city, stay in the car with your seat belt on if it is safer than getting out." },
    { question: "When should I call 999 after a breakdown?", answer: "Call 999 if anyone is hurt, if your car is in a dangerous place, or if you feel unsafe. Then call 07725 943641 to arrange recovery." },
    { question: "Do I need a warning triangle?", answer: "On roads other than motorways, a warning triangle placed at least 45 metres behind your car can warn other drivers. Do not use one on a motorway." },
    { question: "What details should I have ready when I call?", answer: "Your location and a short description of what happened to your car. That is enough for us to arrange your recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Breakdown Safety Guide", item: "https://carrecoverybirmingham.uk/breakdown-safety-guide/" }
  ],
};

const RELATED = [
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
    { href: "/areas-we-cover/", label: "Car recovery in your area" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="What to Do If Your Car Breaks Down" intro="If your car breaks down, the first thing to do is get yourself somewhere safe. Then call Car Recovery Birmingham on 07725 943641 and we will arrange your recovery. This guide covers the two places a breakdown is most likely to happen — on a motorway and in a city — and what to do in each." />
      <Section heading="If you break down on a motorway">
        <p>Try to reach an emergency area — a marked lay-by on a smart motorway — and stop there. If there is no emergency area, stop on the hard shoulder where one exists. Switch on your hazard lights as soon as you stop.</p>
        <p>Get out of the car on the left-hand side, taking any passengers with you. Stand behind the barrier, away from the carriageway, and keep children close. Do not stand in front of the car or on the hard shoulder.</p>
        <p>Do not try to repair the car yourself on a motorway, and do not use a warning triangle on a motorway. If anyone is hurt or you are in danger, call 999 first. Then call 07725 943641 and tell us the motorway, the direction you are travelling and the nearest junction number.</p>
      </Section>
      <Section heading="If you break down in a city" tone="grey">
        <p>Move off the road if you can — into a side street, a car park or a lay-by — and switch on your hazard lights. On a busy road, stay inside the car with your seat belt on if it is safer than getting out.</p>
        <p>On roads other than motorways, you can put a warning triangle at least 45 metres behind your car if you have one and it is safe to do so. Do not walk along a busy road to place it.</p>
        <p>Call 07725 943641 and tell us where your car is — the street, the car park, or the nearest landmark — and what has happened to it. Stay somewhere safe while you wait, and keep your phone with you.</p>
      </Section>
      <Section heading="Breakdown checklist">
        <ul className="list-disc space-y-2 pl-5">
          <li>Switch on your hazard lights.</li>
          <li>Get yourself and your passengers somewhere safe.</li>
          <li>If anyone is hurt or you are in danger, call 999.</li>
          <li>Call 07725 943641 and tell us where your car is.</li>
          <li>Keep your phone charged and with you while you wait.</li>
        </ul>
        <p>
          This guide follows the advice in 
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
      <Section heading="If you break down at night" tone="grey">
        <p>At night, the same rules apply — but visibility is worse, so be extra careful. Switch on your hazard lights as soon as you stop, and keep them on. On a motorway, get out on the left-hand side and stand behind the barrier, away from the traffic. On a city street, stay inside the car with your seat belt on if it is safer than getting out. Keep your phone charged and with you, so we can reach you and you can reach us.</p>
        <p>Keep children and pets with you at all times. Do not let children wander near the road, and do not stand in front of the car or on the carriageway. If you feel unsafe at any point — on a motorway, on a quiet road, or anywhere else — move away from the road and call us from there. If anyone is hurt or you are in danger, call 999 first. We are open 24 hours a day, every day, so a breakdown at 3am is handled the same way as a breakdown at 3pm.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about breaking down" />
      <RelatedLinks heading="More breakdown help" links={RELATED} />
      <CallCta heading="Need recovery right now?" text="Call us now for help. We are open 24 hours a day, every day." />
    </>
  );
}

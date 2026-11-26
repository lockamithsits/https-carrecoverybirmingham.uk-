// Shared site facts — confirmed by the owner 2026-11-26 (see INTAKE.md).
// Everything here is a confirmed fact. Anything unconfirmed is a gate, not a fact.
// No address, no email, no reviews, no prices, no service list on v1.

export const SITE = {
  name: "Car Recovery Birmingham",
  shortName: "Car Recovery Birmingham",
  category: "Car Recovery",
  url: "https://carrecoverybirmingham.uk",
  phoneDisplay: "+44 7725 943641",
  phoneShort: "07725 943641",
  phoneHref: "tel:+447725943641",
  area: "Birmingham",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Use" },
] as const;

// Shared site facts — confirmed by the owner 2026-11-26 (see INTAKE.md).
// Everything here is a confirmed fact. Anything unconfirmed is a gate, not a fact.
// No address, no email, no reviews, no prices. Services + areas confirmed
// via the owner brief 2026-11-26 (see TOPICAL-MAP.md).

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

export const SERVICES = [
  { slug: "breakdown-recovery", name: "Breakdown Recovery", href: "/services/breakdown-recovery/" },
  { slug: "flatbed-wheel-lift-towing", name: "Flatbed and Wheel-Lift Towing", href: "/services/flatbed-wheel-lift-towing/" },
  { slug: "accident-recovery", name: "Accident Recovery", href: "/services/accident-recovery/" },
  { slug: "jump-start", name: "Jump Start", href: "/services/jump-start/" },
  { slug: "tyre-change", name: "Tyre Change", href: "/services/tyre-change/" },
  { slug: "fuel-delivery", name: "Fuel Delivery", href: "/services/fuel-delivery/" },
  { slug: "lockout", name: "Vehicle Lockout", href: "/services/lockout/" },
  { slug: "motorway-recovery", name: "Motorway Recovery", href: "/services/motorway-recovery/" },
  { slug: "vehicle-transport", name: "Vehicle Transport", href: "/services/vehicle-transport/" },
  { slug: "scrap-non-runner-collection", name: "Scrap and Non-Runner Collection", href: "/services/scrap-non-runner-collection/" },
] as const;

export const AREAS = [
  { slug: "solihull", name: "Solihull", href: "/areas/solihull/" },
  { slug: "sutton-coldfield", name: "Sutton Coldfield", href: "/areas/sutton-coldfield/" },
  { slug: "edgbaston", name: "Edgbaston", href: "/areas/edgbaston/" },
  { slug: "erdington", name: "Erdington", href: "/areas/erdington/" },
  { slug: "handsworth", name: "Handsworth", href: "/areas/handsworth/" },
  { slug: "smethwick", name: "Smethwick", href: "/areas/smethwick/" },
  { slug: "dudley", name: "Dudley", href: "/areas/dudley/" },
  { slug: "walsall", name: "Walsall", href: "/areas/walsall/" },
  { slug: "wolverhampton", name: "Wolverhampton", href: "/areas/wolverhampton/" },
  { slug: "west-bromwich", name: "West Bromwich", href: "/areas/west-bromwich/" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/areas-we-cover/", label: "Areas" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/areas-we-cover/", label: "Areas We Cover" },
  { href: "/breakdown-safety-guide/", label: "Breakdown Safety Guide" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Use" },
] as const;

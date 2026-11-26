import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-200">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-bold text-white">Car Recovery Birmingham</p>
          <p className="mt-2 text-sm leading-relaxed">
            Car recovery in Birmingham.
            <br />
            Open 24 hours, every day.
          </p>
          <p className="mt-3 text-sm">
            <a href={SITE.phoneHref} className="font-semibold text-white hover:underline">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-orange-300">
            Opening hours
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            <li className="flex justify-between gap-4">
              <span>Monday – Friday</span>
              <span>Open 24 hours</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span>Open 24 hours</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span>Open 24 hours</span>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-orange-300">Pages</p>
          <ul className="mt-2 space-y-1 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <a
              href={SITE.phoneHref}
              className="inline-block rounded-full bg-safety px-4 py-2 text-sm font-bold text-white hover:bg-safety-dark"
            >
              Call {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-navy-light">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-slate-400 sm:px-6">
          © 2026 Car Recovery Birmingham. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

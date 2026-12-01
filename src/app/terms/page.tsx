import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use | Car Recovery Birmingham — Open 24 Hours",
  description:
    "Read the terms of use for the Car Recovery Birmingham website. They cover using this site and calling us on 07725 943641 for emergency help.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/terms/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/terms/" },
};

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Terms of Use</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 26 November 2026</p>
      <div className="mt-6 space-y-6 leading-relaxed text-slate-700">
        <p>
          These terms cover your use of the Car Recovery Birmingham website at
          carrecoverybirmingham.uk. By using this website, you agree to these terms.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Using this website</h2>
        <p>
          The information on this website is for general information only. We aim to keep
          it accurate and up to date, but we do not promise that it is complete or free
          from error.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Arranging car recovery</h2>
        <p>
          To arrange car recovery, call us on {SITE.phoneDisplay}. Car recovery is
          arranged by phone only — there is no online booking on this website.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Your use of the website</h2>
        <p>
          You must not use this website in a way that breaks the law, or in a way that
          interferes with the website or with other people’s use of it.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Liability</h2>
        <p>
          We are not liable for any loss or damage arising from your use of this website,
          except where the law does not allow us to exclude liability.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Governing law</h2>
        <p>
          These terms are governed by the laws of England and Wales.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Contact us about these terms</h2>
        <p>
          If you have any questions about these terms, call Car Recovery Birmingham on{" "}
          {SITE.phoneDisplay}.
        </p>
      </div>
    </div>
  );
}

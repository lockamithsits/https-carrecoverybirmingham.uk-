import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Car Recovery Birmingham — Open 24 Hours",
  description:
    "Read the privacy policy for Car Recovery Birmingham. It explains what information we collect when you call us, how we use it, and your rights.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/privacy/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/privacy/" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 26 November 2026</p>
      <div className="mt-6 space-y-6 leading-relaxed text-slate-700">
        <p>
          Car Recovery Birmingham (“we”, “us”) respects your privacy. This policy explains
          what information we collect, how we use it, and your rights.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Information we collect</h2>
        <p>
          When you call us on {SITE.phoneDisplay}, we collect your phone number and any
          details you give us on the call, such as where you are in Birmingham and what
          has happened to your car. We need this information to arrange your car recovery
          and to respond to you.
        </p>
        <p>
          This website does not have a contact form, and it does not use analytics or
          advertising cookies.
        </p>
        <h2 className="text-xl font-bold text-slate-900">How we use your information</h2>
        <p>
          We use the information you give us only to arrange your car recovery, to
          communicate with you about it, and to keep records of the calls we receive. We
          do not sell your information to anyone.
        </p>
        <h2 className="text-xl font-bold text-slate-900">How long we keep it</h2>
        <p>
          We keep call records only for as long as we need them for the purposes above,
          and then we delete them.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Your rights</h2>
        <p>
          Under UK data protection law, you have the right to ask for a copy of the
          personal information we hold about you, to ask us to correct it, and to ask us
          to delete it. To make a request, call us on {SITE.phoneDisplay}.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Contact us about this policy</h2>
        <p>
          If you have any questions about this policy, call Car Recovery Birmingham on{" "}
          {SITE.phoneDisplay}.
        </p>
      </div>
    </div>
  );
}

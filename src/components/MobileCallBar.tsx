import { SITE } from "@/lib/site";

// Emergency call bar — mobile only, pure CSS (no JavaScript).
// Hidden on sm+ where the header call button is always visible.
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-navy px-4 py-3 sm:hidden">
      <a
        href={SITE.phoneHref}
        className="block rounded-full bg-safety py-3 text-center text-base font-bold text-white"
      >
        Call Now — {SITE.phoneDisplay}
      </a>
    </div>
  );
}

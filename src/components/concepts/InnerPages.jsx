import AdmissionsExample from "@/components/concepts/AdmissionsExample";
import BannerA from "@/components/concepts/BannerA";
import BannerB from "@/components/concepts/BannerB";
import BannerC from "@/components/concepts/BannerC";
import FeesExample from "@/components/concepts/FeesExample";
import { INNER } from "@/lib/concepts";

const BANNERS = { a: BannerA, b: BannerB, c: BannerC };

export default function InnerPages({ id }) {
  const Banner = BANNERS[id];
  return (
    <>
      <div className="concept-board border-y border-c-line">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-c-muted">Design examples</p>
          <p className="mt-2 max-w-3xl text-xl font-semibold text-c-ink">
            How the inner pages open: Academics, Islamic Education and Student Life, followed by the Admissions and School Fees pages.
          </p>
        </div>
      </div>
      {INNER[id].map((s) => (
        <Banner key={s.id} {...s} />
      ))}
      <AdmissionsExample id={id} />
      <FeesExample id={id} />
    </>
  );
}
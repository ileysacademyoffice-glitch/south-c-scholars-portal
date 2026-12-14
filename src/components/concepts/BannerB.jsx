import CImg from "@/components/concepts/CImg";

const BLOCK = { navy: "bg-c-navy", gold: "bg-c-navy", red: "bg-c-red" };
const TAG = { navy: "bg-c-red text-c-paper", gold: "bg-c-gold text-c-navy", red: "bg-c-navy text-c-paper" };

export default function BannerB({ id, eyebrow, title, text, img, ai, alt, tone }) {
  return (
    <section id={id} className={`grid scroll-mt-12 md:grid-cols-2 ${BLOCK[tone]}`}>
      <div className="flex flex-col justify-center px-5 py-14 md:px-12 md:py-24">
        <p className={`w-fit px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${TAG[tone]}`}>{eyebrow}</p>
        <h2 className="mt-6 font-c-head text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.9] text-c-paper c-condensed">{title}</h2>
        <p className="mt-5 max-w-md leading-relaxed text-c-paper/80">{text}</p>
      </div>
      <CImg src={img} alt={alt} ai={ai} className="aspect-[4/3] md:aspect-auto md:c-diagonal" />
    </section>
  );
}
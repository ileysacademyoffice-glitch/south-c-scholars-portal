import CImg from "@/components/concepts/CImg";

const RULE = { navy: "bg-c-gold", gold: "bg-c-gold", red: "bg-c-red" };

export default function BannerA({ id, eyebrow, title, text, img, ai, alt, tone }) {
  return (
    <section id={id} className="relative isolate flex min-h-[440px] scroll-mt-12 items-end overflow-hidden bg-c-navy md:min-h-[560px]">
      <CImg src={img} alt={alt} ai={ai} fill className="-z-10" veil="bg-gradient-to-t from-c-navy via-c-navy/60 to-c-navy/20" />
      <div className="mx-auto w-full max-w-4xl px-5 pb-14 text-center md:pb-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-c-gold">{eyebrow}</p>
        <span className={`mx-auto mt-4 block h-0.5 w-16 ${RULE[tone]}`} />
        <h2 className="mt-5 font-c-head text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.04] text-c-paper">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-c-paper/80">{text}</p>
      </div>
    </section>
  );
}
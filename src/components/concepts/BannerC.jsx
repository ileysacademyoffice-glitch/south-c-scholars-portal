import CImg from "@/components/concepts/CImg";

const TONE = {
  navy: ["bg-c-navy", "bg-c-navy/10 text-c-navy"],
  gold: ["bg-c-gold", "bg-c-gold/20 text-c-ink"],
  red: ["bg-c-red", "bg-c-red/10 text-c-red"],
};

export default function BannerC({ id, eyebrow, title, text, img, ai, alt, tone }) {
  const [block, chip] = TONE[tone];
  return (
    <section id={id} className="scroll-mt-12 bg-c-paper py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${chip}`}>{eyebrow}</span>
          <h2 className="mt-5 font-c-head text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-c-navy">{title}</h2>
          <p className="mt-4 leading-relaxed text-c-muted">{text}</p>
        </div>
        <div className="relative md:col-span-7">
          <div className={`absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] ${block}`} />
          <CImg src={img} alt={alt} ai={ai} className="aspect-[16/10] rounded-[2rem]" />
        </div>
      </div>
    </section>
  );
}
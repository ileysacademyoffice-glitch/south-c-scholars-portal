import Eyebrow from "@/components/site/Eyebrow";

export default function SectionHead({ eyebrow, title, intro, align = "left", tone = "dark", className = "" }) {
  const centered = align === "center";
  const light = tone === "light";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-2 font-heading text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] ${light ? "text-navy-foreground" : "text-navy"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-navy-foreground/80" : "text-muted-foreground"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
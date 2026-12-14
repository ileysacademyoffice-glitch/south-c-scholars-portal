import Eyebrow from "@/components/site/Eyebrow";

export default function SectionHead({ eyebrow, title, intro, align = "left", tone = "dark", className = "" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <Eyebrow tone={tone} className={centered ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 font-heading text-[clamp(1.9rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.01em] ${tone === "light" ? "text-navy-foreground" : ""}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${tone === "light" ? "text-navy-foreground/80" : "text-muted-foreground"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
// Class banner at the top of each slide: class, category, approximate age and sizes shown.
export default function SlideHeader({ grade, category }) {
  return (
    <header className="grid gap-6 rounded-3xl bg-navy p-6 text-navy-foreground md:grid-cols-[1fr_auto] md:items-end md:p-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {category.label} · {category.name}
        </p>
        <h3 className="mt-2 font-heading text-4xl font-semibold leading-none md:text-5xl">{grade.label}</h3>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-foreground/75">
          The {category.name} design, shown in sizes for ages {grade.age}. Ages are a guide, not a requirement.
        </p>
      </div>
      <div className="md:text-right">
        <p className="text-sm text-navy-foreground/70">Approximate age</p>
        <p className="font-heading text-4xl font-semibold leading-tight">{grade.age}</p>
        <p className="mt-2 inline-flex rounded-full bg-navy-foreground/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-foreground/80">
          Illustrative product images
        </p>
      </div>
    </header>
  );
}
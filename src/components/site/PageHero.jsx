export default function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="pattern-geo border-b border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-medium md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}
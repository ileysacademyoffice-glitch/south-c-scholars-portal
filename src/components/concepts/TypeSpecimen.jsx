export default function TypeSpecimen({ c }) {
  return (
    <div>
      <p className={`text-[2rem] leading-[1.05] text-c-navy ${c.headClass}`}>{c.sample}</p>
      <p className={`mt-2 text-2xl ${c.accentClass}`}>{c.accent}</p>
      <p className="mt-5 font-c-body text-[0.9375rem] leading-relaxed text-c-ink">
        An integrated school combining the Kenyan CBC with a structured Islamic education, from Play Group to Grade 8.
      </p>
      <dl className="mt-5 space-y-2 border-t border-c-line pt-4 text-xs">
        {c.fonts.map(([role, name]) => (
          <div key={role} className="flex justify-between gap-3">
            <dt className="font-semibold uppercase tracking-[0.14em] text-c-muted">{role}</dt>
            <dd className="text-right text-c-ink">{name}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
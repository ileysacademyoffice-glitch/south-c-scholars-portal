const HEAD = { navy: "bg-navy text-navy-foreground", gold: "bg-accent text-accent-foreground" };

export default function FeeTable({ title, note, rows, tone = "navy" }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <table className="w-full text-left">
        <caption className={`px-6 py-5 text-left ${HEAD[tone]}`}>
          <span className="block font-heading text-xl font-semibold leading-tight">{title}</span>
          {note && <span className="mt-1.5 block text-[11px] uppercase tracking-[0.16em] opacity-75">{note}</span>}
        </caption>
        <thead className="sr-only">
          <tr><th scope="col">Level</th><th scope="col">Amount</th></tr>
        </thead>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-border last:border-0">
              <th scope="row" className="px-5 py-4 text-left text-[0.9375rem] font-medium md:px-6">{k}</th>
              <td className="px-5 py-4 text-right md:px-6">
                {v === "FREE" ? (
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-sm font-semibold">{v}</span>
                ) : (
                  <span className="font-heading text-lg font-semibold tabular-nums text-navy">{v}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function FeeTable({ title, note, rows }) {
  return (
    <div className="overflow-hidden rounded border border-border bg-card">
      <div className="bg-navy px-6 py-5 text-navy-foreground">
        <h3 className="font-heading text-xl leading-tight">{title}</h3>
        {note && <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.16em] text-navy-foreground/70">{note}</p>}
      </div>
      <table className="w-full text-left">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-border/70 last:border-0">
              <td className="px-5 py-4 text-[0.9375rem] font-medium md:px-6">{k}</td>
              <td className="px-5 py-4 text-right font-heading text-lg tabular-nums text-primary md:px-6">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
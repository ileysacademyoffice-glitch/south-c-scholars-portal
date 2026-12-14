export default function FeeTable({ title, note, rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="border-b border-border bg-secondary/60 px-6 py-4">
        <h3 className="text-xl">{title}</h3>
        {note && <p className="text-sm text-muted-foreground">{note}</p>}
      </div>
      <table className="w-full text-left">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-border/60 last:border-0">
              <td className="px-6 py-4">{k}</td>
              <td className="px-6 py-4 text-right font-medium tabular-nums">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
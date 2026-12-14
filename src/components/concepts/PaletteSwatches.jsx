export default function PaletteSwatches({ palette }) {
  return (
    <div>
      <div className="flex h-12 overflow-hidden rounded-lg border border-c-line">
        {palette.map((p) => (
          <span key={p.name} className={p.cls} style={{ flexGrow: p.share }} />
        ))}
      </div>
      <ul className="mt-5 space-y-3">
        {palette.map((p) => (
          <li key={p.name} className="flex items-center gap-3">
            <span className={`h-9 w-9 shrink-0 rounded-md border border-c-line ${p.cls}`} />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-c-ink">
                {p.name} <span className="font-normal text-c-muted">{p.hex}</span>
              </span>
              <span className="block text-xs leading-snug text-c-muted">{p.role}</span>
            </span>
            <span className="text-xs tabular-nums text-c-muted">{p.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
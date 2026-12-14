import DeviceFrame from "@/components/concepts/DeviceFrame";

export default function ConceptPreviews({ c }) {
  const src = `/concepts/${c.id}?frame=1`;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <figure className="lg:col-span-8">
        <div className="overflow-hidden rounded-xl border border-c-line bg-c-surface shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-c-line px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-c-red" />
            <span className="h-2.5 w-2.5 rounded-full bg-c-gold" />
            <span className="h-2.5 w-2.5 rounded-full bg-c-line" />
            <span className="ml-3 truncate rounded-full bg-c-paper px-3 py-1 text-xs text-c-muted">
              Concept {c.letter} · homepage on desktop
            </span>
          </div>
          <DeviceFrame src={src} width={1440} height={1000} title={`Concept ${c.letter} homepage on desktop`} />
        </div>
        <figcaption className="mt-3 text-xs text-c-muted">Desktop preview. Scroll inside the frame to see the full page.</figcaption>
      </figure>

      <figure className="mx-auto w-full max-w-[320px] lg:col-span-4">
        <div className="rounded-[2.4rem] bg-c-ink p-2.5 shadow-xl">
          <div className="overflow-hidden rounded-[1.9rem]">
            <DeviceFrame src={src} width={390} height={800} title={`Concept ${c.letter} homepage on mobile`} />
          </div>
        </div>
        <figcaption className="mt-3 text-center text-xs text-c-muted">Mobile preview</figcaption>
      </figure>
    </div>
  );
}
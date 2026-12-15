export default function SampleCard({ sample }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-secondary/50">
      <video
        src={sample.src}
        poster={sample.poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        className="aspect-[4/3] w-full object-cover"
      />
      <figcaption className="p-3">
        <span className="block text-sm font-medium text-navy">{sample.title}</span>
        <span className="block text-xs text-muted-foreground">
          {sample.style} · {sample.aspect} · Illustrative
        </span>
      </figcaption>
    </figure>
  );
}
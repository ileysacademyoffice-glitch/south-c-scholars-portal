import { Image } from "@/components/ui/image";

// Concept image. AI images always carry a visible "Illustrative image" label.
export default function CImg({ src, alt, ai = false, fill = false, tagAt = "top", veil, fx, fy, className = "", imgClass = "" }) {
  const tagPos = tagAt === "bottom" ? "bottom-4 left-1/2 -translate-x-1/2" : "right-3 top-3";
  return (
    <div className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${className}`}>
      <Image src={src} alt={alt} focalPointX={fx} focalPointY={fy} className={`block h-full w-full object-cover ${imgClass}`} />
      {veil && <div className={`absolute inset-0 ${veil}`} />}
      {ai && (
        <span className={`pointer-events-none absolute whitespace-nowrap rounded-full bg-c-ink/75 px-2.5 py-1 font-c-body text-[10px] font-semibold uppercase tracking-[0.12em] text-c-paper ${tagPos}`}>
          Illustrative image
        </span>
      )}
    </div>
  );
}
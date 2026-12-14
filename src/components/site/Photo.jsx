import { Image } from "@/components/ui/image";

// Site image. AI-generated illustrative images always carry a visible label.
export default function Photo({ src, alt, illustrative = false, fill = false, className = "", imgClass = "" }) {
  return (
    <div className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden ${className}`}>
      <Image src={src} alt={alt} className={`block h-full w-full object-cover ${imgClass}`} />
      {illustrative && (
        <span className="pointer-events-none absolute right-3 top-3 whitespace-nowrap rounded-full bg-foreground/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-background">
          Illustrative image
        </span>
      )}
    </div>
  );
}
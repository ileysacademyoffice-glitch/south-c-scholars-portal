import { Image } from "@/components/ui/image";

// A swatch's colour block, or a fabric sample when the swatch is a pattern such as the tartan.
export default function SwatchFill({ swatch, className = "" }) {
  if (swatch.image) {
    return <Image src={swatch.image} alt={`${swatch.name} fabric sample`} className={`object-cover ${className}`} />;
  }
  return <span className={`block ${swatch.className} ${className}`} />;
}
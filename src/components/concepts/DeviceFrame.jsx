import { useRef } from "react";
import { useSize } from "@/hooks/use-size";

// Renders a page in an iframe at a real device width, scaled to fit its container.
export default function DeviceFrame({ src, width, height, title }) {
  const ref = useRef(null);
  const size = useSize(ref);
  const scale = size ? size.width / width : 0;

  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ height: height * scale }}>
      {scale > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          width={width}
          height={height}
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{ transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}
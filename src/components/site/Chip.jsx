import { TONES } from "@/lib/tones";

export default function Chip({ tone = "navy", className = "", children }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${TONES[tone].chip} ${className}`}>
      {children}
    </span>
  );
}
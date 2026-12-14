export default function Eyebrow({ children, tone = "dark", className = "" }) {
  const color = tone === "light" ? "text-accent" : "text-primary";
  return <p className={`font-display text-xl italic leading-tight md:text-2xl ${color} ${className}`}>{children}</p>;
}
export default function Eyebrow({ children, tone = "dark", className = "" }) {
  const color = tone === "light" ? "text-accent" : "text-primary";
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${color} ${className}`}>
      <span className="h-px w-10 shrink-0 bg-accent" />
      {children}
    </p>
  );
}
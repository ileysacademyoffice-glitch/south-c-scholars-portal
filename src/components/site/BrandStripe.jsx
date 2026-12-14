export default function BrandStripe({ className = "h-1.5" }) {
  return (
    <div className={`flex ${className}`} aria-hidden="true">
      <span className="flex-1 bg-navy" />
      <span className="flex-1 bg-primary" />
      <span className="flex-1 bg-accent" />
    </div>
  );
}